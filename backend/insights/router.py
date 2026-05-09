"""Insights: weekly, monthly, and streak endpoints."""

from collections import defaultdict
from datetime import date, timedelta

from fastapi import APIRouter, Depends, Query
from sqlalchemy import select, func, extract
from sqlalchemy.ext.asyncio import AsyncSession

from backend.auth.router import get_current_user
from backend.database import get_db
from backend.models import Reflection, User
from backend.schemas import (
    DayInsight,
    MonthlyInsightsResponse,
    StreakResponse,
    WeeklyInsightsResponse,
)

router = APIRouter(prefix="/insights", tags=["insights"])


def mood_bucket(score: int) -> str:
    """Map a 1-10 score to a named mood bucket."""
    if score <= 3:
        return "low"
    if score <= 6:
        return "neutral"
    if score <= 8:
        return "good"
    return "great"


@router.get("/weekly", response_model=WeeklyInsightsResponse)
async def weekly_insights(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> WeeklyInsightsResponse:
    """Return insights for the last 7 completed days + today."""
    today = date.today()
    start = today - timedelta(days=6)

    result = await db.execute(
        select(Reflection)
        .where(
            Reflection.user_id == user.id,
            func.date(Reflection.created_at) >= start,
        )
        .order_by(Reflection.created_at)
    )
    reflections = result.scalars().all()

    if not reflections:
        return WeeklyInsightsResponse(
            total_reflections=0,
            mood_avg=None,
            mood_distribution={},
            top_emotion=None,
            streak_days=0,
        )

    mood_scores = [r.mood_score for r in reflections if r.mood_score is not None]
    mood_avg = round(sum(mood_scores) / len(mood_scores), 2) if mood_scores else None

    distribution: dict[str, int] = defaultdict(int)
    for r in reflections:
        if r.mood_score is not None:
            distribution[mood_bucket(r.mood_score)] += 1

    top_emotion = max(distribution, key=distribution.get) if distribution else None

    # Streak: consecutive days with at least one reflection ending today or yesterday
    streak = 0
    check = today
    day_set = {func.date(Reflection.created_at) for r in reflections}

    # Count distinct dates in the last 30 days to feed streak calc
    daily_reflections: dict[date, int] = defaultdict(int)
    for r in reflections:
        daily_reflections[r.created_at.date()] += 1

    streak = 0
    d = today
    while d >= start:
        if daily_reflections.get(d, 0) > 0:
            streak += 1
            d -= timedelta(days=1)
        else:
            break

    return WeeklyInsightsResponse(
        total_reflections=len(reflections),
        mood_avg=mood_avg,
        mood_distribution=dict(distribution),
        top_emotion=top_emotion,
        streak_days=streak,
    )


@router.get("/monthly", response_model=MonthlyInsightsResponse)
async def monthly_insights(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
    days: int = Query(default=30, ge=7, le=365),
) -> MonthlyInsightsResponse:
    """Return daily mood averages for the last N days (default 30)."""
    today = date.today()
    start = today - timedelta(days=days - 1)

    result = await db.execute(
        select(Reflection).where(
            Reflection.user_id == user.id,
            func.date(Reflection.created_at) >= start,
        )
    )
    reflections = result.scalars().all()

    daily: dict[date, list[int]] = defaultdict(list)
    for r in reflections:
        if r.mood_score is not None:
            daily[r.created_at.date()].append(r.mood_score)

    daily_data: list[DayInsight] = []
    mood_scores: list[float] = []

    d = start
    while d <= today:
        scores = daily.get(d, [])
        avg: float | None = round(sum(scores) / len(scores), 2) if scores else None
        if avg is not None:
            mood_scores.append(avg)
        daily_data.append(DayInsight(date=d.isoformat(), mood_avg=avg, count=len(scores)))
        d += timedelta(days=1)

    overall_avg = round(sum(mood_scores) / len(mood_scores), 2) if mood_scores else None

    return MonthlyInsightsResponse(
        daily_data=daily_data,
        mood_avg=overall_avg,
        total_reflections=len(reflections),
    )


@router.get("/streak", response_model=StreakResponse)
async def streak_insights(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> StreakResponse:
    """Calculate current and longest reflection streaks."""
    result = await db.execute(
        select(func.date(Reflection.created_at).label("d"))
        .where(Reflection.user_id == user.id)
        .distinct()
        .order_by(func.date(Reflection.created_at).desc())
    )
    dates = [row[0] for row in result.fetchall()]

    if not dates:
        return StreakResponse(current_streak=0, longest_streak=0, total_reflection_days=0)

    total_days = len(dates)

    # Longest streak
    longest = 1
    current = 1
    sorted_dates = sorted(dates)
    for i in range(1, len(sorted_dates)):
        if (sorted_dates[i] - sorted_dates[i - 1]).days == 1:
            current += 1
            longest = max(longest, current)
        else:
            current = 1

    # Current streak (must include today or yesterday)
    today = date.today()
    current_streak = 0
    cursor = today
    date_set = set(dates)
    while cursor >= sorted_dates[0]:
        if cursor in date_set:
            current_streak += 1
            cursor -= timedelta(days=1)
        else:
            break

    return StreakResponse(
        current_streak=current_streak,
        longest_streak=longest,
        total_reflection_days=total_days,
    )