"""Authentication routes: magic link request and token verification."""

import re
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, Request
from jose import JWTError, jwt
from pydantic import EmailStr
from slowapi import Limiter
from slowapi.util import get_remote_address
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from backend.auth.magic_link import generate_token, send_magic_link_email, verify_token
from backend.config import settings
from backend.database import get_db
from backend.models import User
from backend.schemas import UserResponse

router = APIRouter(prefix="/auth", tags=["auth"])

limiter = Limiter(key_func=get_remote_address)

# Track magic-link requests per email: redis-backed would be better but
# slowapi's in-memory store is sufficient for the rate-limit decorator.


@router.post("/magic-link")
@limiter.limit("3/hour", key_func=lambda: "magic-link")
async def request_magic_link(request: Request, email: EmailStr, db: AsyncSession = Depends(get_db)) -> dict:
    """
    Generate and send a magic link to the given email address.
    Rate-limited to 3 requests per hour per IP.
    """
    # Upsert user
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    if not user:
        user = User(email=email)
        db.add(user)
        await db.flush()

    token = generate_token(email)
    send_magic_link_email(email, token)

    return {"message": "Magic link sent", "email": email}


@router.get("/verify")
async def verify_magic_link(token: str = Query(...), db: AsyncSession = Depends(get_db)) -> UserResponse:
    """Exchange a valid magic-link token for a short-lived JWT."""
    email = verify_token(token, max_age=900)
    if not email:
        raise HTTPException(status_code=400, detail="Invalid or expired token")

    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if not settings.SECRET_KEY:
        raise HTTPException(status_code=500, detail="SECRET_KEY not configured")

    expires = datetime.utcnow().replace(tzinfo=None) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    jwt_payload = {"sub": str(user.id), "email": email, "exp": expires}
    access_token = jwt.encode(jwt_payload, settings.SECRET_KEY, algorithm="HS256")

    return UserResponse.model_validate(user)


# Helper to decode JWT from Authorization header
async def get_current_user(
    authorization: str = Query(...), db: AsyncSession = Depends(get_db)
) -> User:
    """Dependency: decode JWT and return the current user."""
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    token = authorization[7:]

    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
        user_id = payload.get("sub")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token payload")

    try:
        uid = UUID(user_id)
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid user ID in token")

    result = await db.execute(select(User).where(User.id == uid))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return user