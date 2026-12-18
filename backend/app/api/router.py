from fastapi import APIRouter

from app.api.routes.articles import router as articles_router
from app.api.routes.auth import router as auth_router

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(auth_router)
api_router.include_router(articles_router)
