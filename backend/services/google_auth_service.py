from sqlmodel import Session, select
from models import User
from auth import create_access_token
from typing import Dict, Any
import requests
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from config import settings
from fastapi import HTTPException, status


class GoogleAuthService:
    @staticmethod
    def verify_google_token(token: str) -> Dict[str, Any]:
        """
        Verify the Google ID token and return user information
        """
        try:
            # Verify the token using Google's public keys
            idinfo = id_token.verify_oauth2_token(
                token,
                google_requests.Request(),
                settings.GOOGLE_CLIENT_ID
            )

            # Verify that the audience matches your app's client ID
            # Allow both the client ID and array of client IDs
            aud = idinfo['aud']
            if isinstance(aud, str):
                aud = [aud]

            if settings.GOOGLE_CLIENT_ID not in aud:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail=f"Invalid token audience. Expected {settings.GOOGLE_CLIENT_ID}, got {idinfo['aud']}"
                )

            # Verify that the token is meant for your app
            if idinfo['iss'] not in ['accounts.google.com', 'https://accounts.google.com']:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Wrong issuer"
                )

            # Check if the token is expired
            import time
            if idinfo['exp'] < time.time():
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Token expired"
                )

            return idinfo
        except ValueError as e:
            # Handle ValueError which can occur during token verification
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=f"Invalid Google token: {str(e)}"
            )
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail=f"Authentication error: {str(e)}"
            )

    @classmethod
    def get_or_create_user_from_google(
        cls,
        google_user_data: Dict[str, Any],
        session: Session
    ) -> User:
        """
        Get existing user by Google ID or email, or create a new one
        """
        # First, try to find user by Google ID
        google_id = google_user_data.get('sub')

        # Query for user with this Google ID
        statement = select(User).where(User.google_id == google_id)
        user = session.exec(statement).first()

        if user:
            # User exists with this Google ID, return it
            return user

        # If not found by Google ID, try to find by email
        email = google_user_data.get('email')
        if email:
            statement = select(User).where(User.email == email)
            user = session.exec(statement).first()

            if user:
                # Update user with Google ID
                user.google_id = google_id
                session.add(user)
                session.commit()
                session.refresh(user)
                return user

        # User doesn't exist, create a new one
        user = User(
            email=email,
            name=google_user_data.get('name'),
            google_id=google_id,
            profile_picture=google_user_data.get('picture')
        )

        session.add(user)
        session.commit()
        session.refresh(user)

        return user

    @classmethod
    def handle_google_login(
        cls,
        token: str,
        session: Session
    ) -> Dict[str, Any]:
        """
        Handle the complete Google login flow
        """
        # Verify the Google token
        google_user_data = cls.verify_google_token(token)

        # Get or create user
        user = cls.get_or_create_user_from_google(google_user_data, session)

        # Create access token
        access_token = create_access_token(data={"sub": user.id})

        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "name": user.name,
                "created_at": user.created_at,
                "updated_at": user.updated_at
            }
        }