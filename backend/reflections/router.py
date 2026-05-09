"""Reflections CRUD endpoints."""

from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from backend.auth.router import get_current_user
from backend.database import get_db
from backend.models import Reflection, User
from backend.schemas import (
    ReflectionCreate,
    ReflectionResponse,
    ReflectionUpdate,
)

router = APIRouter(prefix="/reflections", tags=["reflections"])


@router.get("", response_model=list[ReflectionResponse])
async def list_reflections(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    question_id: str | None = None,
    start_date: str | None = None,
    end_date: str | None = None,
) -> list[Reflection]:
    """Return the authenticated user's reflections, newest first."""
    q = select(Reflection).where(Reflection.user_id == user.id).order_by(Reflection.created_at.desc())

    if question_id:
        q = q.where(Reflection.question_id == question_id)
    if start_date:
        q = q.where(Reflection.created_at >= start_date)
    if end_date:
        q = q.where(Reflection.created_at <= end_date)

    q = q.offset(offset).limit(limit)
    result = await db.execute(q)
    return result.scalars().all()


@router.post("", response_model=ReflectionResponse, status_code=201)
async def create_reflection(
    data: ReflectionCreate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> Reflection:
    """Create a new reflection."""
    reflection = Reflection(
        user_id=user.id,
        question_id=data.question_id,
        answer=data.answer,
        mood_score=data.mood_score,
    )
    db.add(reflection)
    await db.flush()
    await db.refresh(reflection)
    return reflection


@router.put("/{reflection_id}", response_model=ReflectionResponse)
async def update_reflection(
    reflection_id: UUID,
    data: ReflectionUpdate,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> Reflection:
    """Update an existing reflection (owner's only)."""
    result = await db.execute(
        select(Reflection).where(Reflection.id == reflection_id, Reflection.user_id == user.id)
    )
    reflection = result.scalar_one_or_none()
    if not reflection:
        raise HTTPException(status_code=404, detail="Reflection not found")

    if data.answer is not None:
        reflection.answer = data.answer
    if data.mood_score is not None:
        reflection.mood_score = data.mood_score

    await db.flush()
    await db.refresh(reflection)
    return reflection


@router.delete("/{reflection_id}", status_code=204)
async def delete_reflection(
    reflection_id: UUID,
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> None:
    """Delete a reflection (owner's only)."""
    result = await db.execute(
        select(Reflection).where(Reflection.id == reflection_id, Reflection.user_id == user.id)
    )
    reflection = result.scalar_one_or_none()
    if not reflection:
        raise HTTPException(status_code=404, detail="Reflection not found")

    await db.delete(reflection)