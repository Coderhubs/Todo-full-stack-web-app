from sqlmodel import Session, select
from models import User
from auth import create_access_token
from passlib.context import CryptContext
from typing import Optional
from fastapi import HTTPException, status

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class AuthService:
    @staticmethod
    def verify_password(plain_password: str, hashed_password: str) -> bool:
        return pwd_context.verify(plain_password, hashed_password)

    @staticmethod
    def get_password_hash(password: str) -> str:
        return pwd_context.hash(password)

    @classmethod
    def register_user(
        cls,
        email: str,
        password: str,
        name: Optional[str],
        session: Session
    ) -> User:
        # Check if user already exists
        existing_user = session.exec(select(User).where(User.email == email)).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )

        # Hash the password
        hashed_password = cls.get_password_hash(password)

        # Create new user
        user = User(email=email, name=name, hashed_password=hashed_password)
        session.add(user)
        session.commit()
        session.refresh(user)

        return user

    @classmethod
    def authenticate_user(
        cls,
        email: str,
        password: str,
        session: Session
    ) -> Optional[User]:
        # Find user by email
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()

        if not user or not cls.verify_password(password, user.hashed_password):
            return None

        return user

    @classmethod
    def create_token_for_user(cls, user: User) -> str:
        # Create access token
        access_token = create_access_token(data={"sub": user.id})
        return access_token