"""CareAuth AI — FastAPI Application Entry Point"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.seed.seed import seed_data

@asynccontextmanager
async def lifespan(app: FastAPI):
    seed_data()
    yield

app = FastAPI(
    title="CareAuth AI",
    description="AI-Powered Prior Authorization & Documentation Assistant — MVP",
    version="1.0.0",
    lifespan=lifespan,
)

import os

# CORS — Support local development and Vercel cloud deployments
frontend_origin = os.getenv("FRONTEND_ORIGIN", "*")
allowed_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
if frontend_origin and frontend_origin != "*" and frontend_origin not in allowed_origins:
    allowed_origins.append(frontend_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins if frontend_origin != "*" else ["*"],
    allow_origin_regex=r"https://.*\.vercel\.app" if frontend_origin != "*" else None,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/health")
async def health():
    return {"status": "ok"}
