from fastapi import APIRouter, Depends, HTTPException, status, Form
from sqlmodel import Session
from auth import get_current_user
from database import get_session
from models import User, UserPublic
from typing import Optional
from services.auth_service import AuthService
from services.google_auth_service import GoogleAuthService

router = APIRouter()

@router.post("/register", response_model=UserPublic)
def register_user(
    email: str = Form(...),
    password: str = Form(...),
    name: Optional[str] = Form(None),
    session: Session = Depends(get_session)
):
    user = AuthService.register_user(email, password, name, session)

    return user


@router.post("/login")
def login_user(
    email: str = Form(...),
    password: str = Form(...),
    session: Session = Depends(get_session)
):
    user = AuthService.authenticate_user(email, password, session)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )

    # Create access token
    access_token = AuthService.create_token_for_user(user)

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserPublic(
            id=user.id,
            email=user.email,
            name=user.name,
            created_at=user.created_at,
            updated_at=user.updated_at
        )
    }


@router.get("/me", response_model=UserPublic)
def get_user_me(current_user: User = Depends(get_current_user)):
    return current_user


@router.post("/google-login", response_model=dict)
def google_login(
    token: str = Form(...),
    session: Session = Depends(get_session)
):
    """Handle Google OAuth login"""
    try:
        result = GoogleAuthService.handle_google_login(token, session)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )