from fastapi import APIRouter

api_router = APIRouter()

# Import all API routes
from api import auth, tasks

# Include the routers
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(tasks.router, prefix="/tasks", tags=["tasks"])