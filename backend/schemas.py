"""Pydantic v2 request/response schemas."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field


# ── User ──────────────────────────────────────────────────────────────────────


class UserCreate(BaseModel):
    email: EmailStr


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    email: str
    created_at: datetime


# ── Reflection ────────────────────────────────────────────────────────────────


class ReflectionCreate(BaseModel):
    question_id: str = Field(..., min_length=1, max_length=50)
    answer: str = Field(..., min_length=1, max_length=10000)
    mood_score: int | None = Field(default=None, ge=1, le=10)


class ReflectionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    user_id: UUID
    question_id: str
    answer: str
    mood_score: int | None
    created_at: datetime
    updated_at: datetime


class ReflectionUpdate(BaseModel):
    answer: str | None = Field(default=None, min_length=1, max_length=10000)
    mood_score: int | None = Field(default=None, ge=1, le=10)


# ── Question ───────────────────────────────────────────────────────────────────


class QuestionResponse(BaseModel):
    id: str
    text: str
    category: str
    weekday: int


# ── Insights ───────────────────────────────────────────────────────────────────


class DayInsight(BaseModel):
    date: str
    mood_avg: float | None
    count: int


class WeeklyInsightsResponse(BaseModel):
    total_reflections: int
    mood_avg: float | None
    mood_distribution: dict[str, int]
    top_emotion: str | None
    streak_days: int


class MonthlyInsightsResponse(BaseModel):
    daily_data: list[DayInsight]
    mood_avg: float | None
    total_reflections: int


class StreakResponse(BaseModel):
    current_streak: int
    longest_streak: int
    total_reflection_days: int