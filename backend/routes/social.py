from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.security import HTTPAuthorizationCredentials
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
import uuid
from pathlib import Path
from datetime import datetime

from models import Post, PostCreate, PostUpdate, Comment, User, UserResponse
from auth import get_current_user, security

router = APIRouter(prefix="/social", tags=["social"])

# File upload configuration for posts
UPLOAD_DIR = Path("uploads/posts")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB for posts

async def get_db():
    # Will be properly injected in server.py
    pass

@router.get("/feed")
async def get_feed(
    skip: int = 0,
    limit: int = 20,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get user feed with posts from community members."""
    # Handle None database dependency
    if db is None:
        from server import db as fallback_db
        db = fallback_db
        
    current_user = await get_current_user(credentials, db)
    
    # Get posts from user and their community members
    user_ids = [current_user.id] + current_user.community_members
    
    posts_cursor = db.posts.find(
        {"user_id": {"$in": user_ids}}
    ).sort("created_at", -1).skip(skip).limit(limit)
    
    posts = []
    async for post_data in posts_cursor:
        # Get author info
        author = await db.users.find_one({"id": post_data["user_id"]})
        post_data["author"] = UserResponse(**author) if author else None
        posts.append(post_data)
    
    return {"posts": posts}

@router.post("/posts", response_model=dict)
async def create_post(
    post_data: PostCreate,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Create a new post."""
    # Handle None database dependency
    if db is None:
        from server import db as fallback_db
        db = fallback_db
        
    current_user = await get_current_user(credentials, db)
    
    post = Post(
        user_id=current_user.id,
        content=post_data.content,
        images=post_data.images,
        post_type=post_data.post_type
    )
    
    await db.posts.insert_one(post.dict())
    
    return {"message": "Post created successfully", "post_id": post.id}

@router.get("/posts/{post_id}")
async def get_post(
    post_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get a specific post."""
    current_user = await get_current_user(credentials, db)
    
    post_data = await db.posts.find_one({"id": post_id})
    if not post_data:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Get author info
    author = await db.users.find_one({"id": post_data["user_id"]})
    post_data["author"] = UserResponse(**author) if author else None
    
    return post_data

@router.put("/posts/{post_id}")
async def update_post(
    post_id: str,
    post_update: PostUpdate,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Update a post (only by author)."""
    current_user = await get_current_user(credentials, db)
    
    post = await db.posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    if post["user_id"] != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to edit this post")
    
    update_data = {k: v for k, v in post_update.dict().items() if v is not None}
    if update_data:
        update_data["updated_at"] = datetime.utcnow()
        await db.posts.update_one({"id": post_id}, {"$set": update_data})
    
    return {"message": "Post updated successfully"}

@router.delete("/posts/{post_id}")
async def delete_post(
    post_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Delete a post (only by author or admin)."""
    current_user = await get_current_user(credentials, db)
    
    post = await db.posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    if post["user_id"] != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Not authorized to delete this post")
    
    await db.posts.delete_one({"id": post_id})
    
    return {"message": "Post deleted successfully"}

@router.post("/posts/{post_id}/like")
async def toggle_like(
    post_id: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Like or unlike a post."""
    current_user = await get_current_user(credentials, db)
    
    post = await db.posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    likes = post.get("likes", [])
    
    if current_user.id in likes:
        # Unlike
        await db.posts.update_one(
            {"id": post_id},
            {"$pull": {"likes": current_user.id}}
        )
        action = "unliked"
    else:
        # Like
        await db.posts.update_one(
            {"id": post_id},
            {"$addToSet": {"likes": current_user.id}}
        )
        action = "liked"
    
    return {"message": f"Post {action} successfully"}

@router.post("/posts/{post_id}/comment")
async def add_comment(
    post_id: str,
    content: str,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Add a comment to a post."""
    current_user = await get_current_user(credentials, db)
    
    post = await db.posts.find_one({"id": post_id})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    comment = Comment(
        user_id=current_user.id,
        content=content
    )
    
    await db.posts.update_one(
        {"id": post_id},
        {"$push": {"comments": comment.dict()}}
    )
    
    return {"message": "Comment added successfully", "comment_id": comment.id}

@router.post("/upload-post-image")
async def upload_post_image(
    file: UploadFile = File(...),
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Upload image for post."""
    current_user = await get_current_user(credentials, db)
    
    # Validate file
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file selected")
    
    file_extension = Path(file.filename).suffix.lower()
    if file_extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400, 
            detail=f"File type {file_extension} not allowed"
        )
    
    # Check file size
    file_content = await file.read()
    if len(file_content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB")
    
    # Generate unique filename
    file_id = str(uuid.uuid4())
    filename = f"{file_id}{file_extension}"
    file_path = UPLOAD_DIR / filename
    
    # Save file
    with open(file_path, "wb") as buffer:
        buffer.write(file_content)
    
    image_url = f"/uploads/posts/{filename}"
    return {"image_url": image_url}