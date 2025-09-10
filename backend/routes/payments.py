from fastapi import APIRouter, HTTPException, Request, status, Depends
from pydantic import BaseModel
from typing import Optional, Dict, Any
import os
from datetime import datetime
from motor.motor_asyncio import AsyncIOMotorDatabase

from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest
from ..models import PaymentTransaction, PaymentTransactionCreate, PaymentStatus

router = APIRouter(prefix="/api/payments", tags=["payments"])

# Subscription packages
SUBSCRIPTION_PACKAGES = {
    "monthly": {
        "amount": 10.0,
        "currency": "usd",
        "name": "Monthly Sacred Sisterhood",
        "description": "Access to all premium features for 1 month"
    }
}

class CheckoutRequest(BaseModel):
    package_id: str
    origin_url: str
    user_email: Optional[str] = None

class WebhookResponse(BaseModel):
    success: bool
    message: str

async def get_stripe_checkout():
    """Initialize Stripe checkout client"""
    api_key = os.environ.get('STRIPE_API_KEY')
    if not api_key:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Stripe API key not configured"
        )
    
    webhook_url = f"{os.environ.get('REACT_APP_BACKEND_URL', 'http://localhost:8001')}/api/payments/webhook/stripe"
    return StripeCheckout(api_key=api_key, webhook_url=webhook_url)

async def get_database() -> AsyncIOMotorDatabase:
    """Get database connection"""
    from ..server import db
    return db

@router.post("/checkout/session", response_model=CheckoutSessionResponse)
async def create_checkout_session(
    request: CheckoutRequest,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a Stripe checkout session for subscription"""
    
    # Validate package
    if request.package_id not in SUBSCRIPTION_PACKAGES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid subscription package"
        )
    
    package = SUBSCRIPTION_PACKAGES[request.package_id]
    stripe_checkout = await get_stripe_checkout()
    
    # Build URLs from provided origin
    success_url = f"{request.origin_url}/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{request.origin_url}/cancel"
    
    # Create checkout session request
    checkout_request = CheckoutSessionRequest(
        amount=package["amount"],
        currency=package["currency"],
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "package_id": request.package_id,
            "package_name": package["name"],
            "user_email": request.user_email or "anonymous"
        }
    )
    
    try:
        # Create Stripe checkout session
        session = await stripe_checkout.create_checkout_session(checkout_request)
        
        # Create payment transaction record
        transaction = PaymentTransactionCreate(
            session_id=session.session_id,
            user_email=request.user_email,
            amount=package["amount"],
            currency=package["currency"],
            metadata={
                "package_id": request.package_id,
                "package_name": package["name"]
            }
        )
        
        # Store in database
        await db.payment_transactions.insert_one({
            **transaction.dict(),
            "payment_status": PaymentStatus.INITIATED.value,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        })
        
        return session
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create checkout session: {str(e)}"
        )

@router.get("/checkout/status/{session_id}", response_model=CheckoutStatusResponse)
async def get_checkout_status(
    session_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get the status of a checkout session"""
    
    stripe_checkout = await get_stripe_checkout()
    
    try:
        # Get status from Stripe
        checkout_status = await stripe_checkout.get_checkout_status(session_id)
        
        # Update database record
        update_data = {
            "payment_status": checkout_status.payment_status,
            "updated_at": datetime.utcnow()
        }
        
        # Only mark as completed once to prevent duplicate processing
        if checkout_status.payment_status == "paid":
            existing_transaction = await db.payment_transactions.find_one({
                "session_id": session_id,
                "payment_status": {"$ne": PaymentStatus.COMPLETED.value}
            })
            
            if existing_transaction:
                update_data["payment_status"] = PaymentStatus.COMPLETED.value
                
                # TODO: Here you would:
                # 1. Activate user subscription
                # 2. Send welcome email
                # 3. Grant access to premium features
                
        elif checkout_status.status == "expired":
            update_data["payment_status"] = PaymentStatus.EXPIRED.value
        elif checkout_status.payment_status == "unpaid":
            update_data["payment_status"] = PaymentStatus.FAILED.value
            
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": update_data}
        )
        
        return checkout_status
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get checkout status: {str(e)}"
        )

@router.post("/webhook/stripe", response_model=WebhookResponse)
async def stripe_webhook(
    request: Request,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Handle Stripe webhook events"""
    
    stripe_checkout = await get_stripe_checkout()
    
    try:
        # Get request body and signature
        body = await request.body()
        signature = request.headers.get("Stripe-Signature")
        
        if not signature:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Missing Stripe signature"
            )
        
        # Handle webhook
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Update database based on webhook event
        if webhook_response.session_id:
            update_data = {
                "payment_status": webhook_response.payment_status,
                "updated_at": datetime.utcnow()
            }
            
            # Process successful payments
            if webhook_response.payment_status == "paid" and webhook_response.event_type == "checkout.session.completed":
                existing_transaction = await db.payment_transactions.find_one({
                    "session_id": webhook_response.session_id,
                    "payment_status": {"$ne": PaymentStatus.COMPLETED.value}
                })
                
                if existing_transaction:
                    update_data["payment_status"] = PaymentStatus.COMPLETED.value
                    
                    # TODO: Activate subscription and grant access
                    # This is where you would:
                    # 1. Update user's subscription status
                    # 2. Send confirmation email
                    # 3. Grant premium access
                    
            await db.payment_transactions.update_one(
                {"session_id": webhook_response.session_id},
                {"$set": update_data}
            )
        
        return WebhookResponse(success=True, message="Webhook processed successfully")
        
    except Exception as e:
        # Log the error but don't raise to avoid webhook retry loops
        print(f"Webhook error: {str(e)}")
        return WebhookResponse(success=False, message=f"Webhook processing failed: {str(e)}")

@router.get("/packages")
async def get_subscription_packages():
    """Get available subscription packages"""
    return {
        "packages": SUBSCRIPTION_PACKAGES
    }

@router.get("/transactions")
async def get_user_transactions(
    user_email: Optional[str] = None,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get payment transactions for a user (admin only for now)"""
    
    query = {}
    if user_email:
        query["user_email"] = user_email
    
    transactions = await db.payment_transactions.find(query).sort("created_at", -1).limit(50).to_list(50)
    
    # Convert ObjectId to string for JSON serialization
    for transaction in transactions:
        if "_id" in transaction:
            del transaction["_id"]
    
    return {"transactions": transactions}