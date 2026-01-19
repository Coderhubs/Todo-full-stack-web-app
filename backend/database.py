from sqlmodel import create_engine, Session, SQLModel
from models import User, Task
from config import settings
import os

# Use DATABASE_URL from environment if available, otherwise use settings
DATABASE_URL = os.getenv("DATABASE_URL", settings.DATABASE_URL)
engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    """Create database tables"""
    SQLModel.metadata.create_all(engine)

def get_session():
    """Get database session"""
    with Session(engine) as session:
        yield session