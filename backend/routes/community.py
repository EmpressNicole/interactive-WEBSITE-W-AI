from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from datetime import datetime

from models import User, UserResponse, CommunityRequest
from auth import get_current_user, security

router = APIRouter(prefix="/community", tags=["community"])

async def get_db():
    # Will be properly injected in server.py
    pass

@router.get("/members", response_model=List[UserResponse])
async def get_community_members(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get current user's community members."""
    current_user = await get_current_user(credentials, db)
    
    members = []
    for member_id in current_user.community_members:
        member_data = await db.users.find_one({"id": member_id})
        if member_data:
            members.append(UserResponse(**member_data))
    
    return members

@router.post("/add/{user_id}")
async def add_to_community(
    user_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Send community request to another user."""
    current_user = await get_current_user(credentials, db)
    
    if user_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot add yourself")
    
    # Check if target user exists
    target_user = await db.users.find_one({"id": user_id})
    if not target_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check if already in community
    if user_id in current_user.community_members:
        raise HTTPException(status_code=400, detail="User already in your community")
    
    # Check if request already exists
    existing_request = await db.community_requests.find_one({
        "requester_id": current_user.id,
        "target_id": user_id,
        "status": "pending"
    })
    
    if existing_request:
        raise HTTPException(status_code=400, detail="Request already sent")
    
    # Create community request
    request = CommunityRequest(
        requester_id=current_user.id,
        target_id=user_id
    )
    
    await db.community_requests.insert_one(request.dict())
    
    return {"message": "Community request sent successfully"}

@router.get("/requests")
async def get_community_requests(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get pending community requests for current user."""
    current_user = await get_current_user(credentials, db)
    
    requests_cursor = db.community_requests.find({
        "target_id": current_user.id,
        "status": "pending"
    })
    
    requests = []
    async for request_data in requests_cursor:
        # Get requester info
        requester = await db.users.find_one({"id": request_data["requester_id"]})
        if requester:
            request_data["requester"] = UserResponse(**requester)
            requests.append(request_data)
    
    return {"requests": requests}

@router.post("/requests/{request_id}/accept")
async def accept_community_request(
    request_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Accept a community request."""
    current_user = await get_current_user(credentials, db)
    
    request = await db.community_requests.find_one({
        "id": request_id,
        "target_id": current_user.id,
        "status": "pending"
    })
    
    if not request:
        raise HTTPException(status_code=404, detail="Request not found")
    
    # Add each other to community members
    await db.users.update_one(
        {"id": current_user.id},
        {"$addToSet": {"community_members": request["requester_id"]}}
    )
    
    await db.users.update_one(
        {"id": request["requester_id"]},
        {"$addToSet": {"community_members": current_user.id}}
    )
    
    # Update request status
    await db.community_requests.update_one(
        {"id": request_id},
        {"$set": {"status": "accepted"}}
    )
    
    return {"message": "Community request accepted"}

@router.post("/requests/{request_id}/reject")
async def reject_community_request(
    request_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Reject a community request."""
    current_user = await get_current_user(credentials, db)
    
    request = await db.community_requests.find_one({
        "id": request_id,
        "target_id": current_user.id,
        "status": "pending"
    })
    
    if not request:
        raise HTTPException(status_code=404, detail="Request not found")
    
    # Update request status
    await db.community_requests.update_one(
        {"id": request_id},
        {"$set": {"status": "rejected"}}
    )
    
    return {"message": "Community request rejected"}

@router.delete("/remove/{user_id}")
async def remove_from_community(
    user_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Remove user from community."""
    current_user = await get_current_user(credentials, db)
    
    if user_id not in current_user.community_members:
        raise HTTPException(status_code=400, detail="User not in your community")
    
    # Remove from both users' community lists
    await db.users.update_one(
        {"id": current_user.id},
        {"$pull": {"community_members": user_id}}
    )
    
    await db.users.update_one(
        {"id": user_id},
        {"$pull": {"community_members": current_user.id}}
    )
    
    return {"message": "User removed from community"}

@router.get("/search")
async def search_users(
    query: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Search users by username or email."""
    # Handle None database dependency
    if db is None:
        from server import db as fallback_db
        db = fallback_db
        
    current_user = await get_current_user(credentials, db)
    
    users_cursor = db.users.find({
        "$and": [
            {"id": {"$ne": current_user.id}},  # Exclude current user
            {
                "$or": [
                    {"username": {"$regex": query, "$options": "i"}},
                    {"email": {"$regex": query, "$options": "i"}}
                ]
            }
        ]
    }).limit(20)
    
    users = []
    async for user_data in users_cursor:
        users.append(UserResponse(**user_data))
    
    return {"users": users}