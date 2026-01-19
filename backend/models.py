from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
from typing import Optional, TYPE_CHECKING

if TYPE_CHECKING:
    from models import User

class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: bool = Field(default=False)
    category: str = Field(default="General", max_length=50)  # Category for the task

class Task(TaskBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship to User (owner of the task)
    user: Optional["User"] = Relationship(back_populates="tasks")

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    name: Optional[str] = Field(max_length=255)
    hashed_password: str = Field(sa_column_kwargs={"nullable": True})  # Can be null for Google auth
    google_id: Optional[str] = Field(default=None, unique=True, index=True)  # Google user ID
    profile_picture: Optional[str] = Field(default=None)  # Profile picture URL
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship to Tasks
    tasks: list[Task] = Relationship(back_populates="user")

# For API requests/responses
class TaskCreate(TaskBase):
    pass

class TaskUpdate(SQLModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: Optional[bool] = None
    category: Optional[str] = Field(default=None, max_length=50)

class TaskPublic(TaskBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime

class UserPublic(SQLModel):
    id: int
    email: str
    name: Optional[str]
    profile_picture: Optional[str] = None
    created_at: datetime
    updated_at: datetime