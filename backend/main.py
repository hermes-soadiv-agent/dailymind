"""FastAPI application entry point with CORS, lifespan, and all routers."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from backend.config import settings
from backend.database import Base, engine


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown handlers."""
    # Startup: create tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown: dispose engine
    await engine.dispose()


app = FastAPI(
    title="DailyMind API",
    description="Mindfulness and reflection tracking backend",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rate limit exceeded handler
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# Routers
from backend.auth.router import router as auth_router
from backend.reflections.router import router as reflections_router
from backend.insights.router import router as insights_router

app.include_router(auth_router)
app.include_router(reflections_router)
app.include_router(insights_router)


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/")
async def root():
    return {"message": "DailyMind API", "version": "1.0.0"}