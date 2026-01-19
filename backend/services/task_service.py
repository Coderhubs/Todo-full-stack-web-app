from sqlmodel import Session, select
from models import Task, TaskCreate, TaskUpdate, User
from typing import List, Optional
from fastapi import HTTPException, status
from utils import verify_task_owner


class TaskService:
    @classmethod
    def create_task(
        cls,
        task_data: TaskCreate,
        user_id: int,
        session: Session
    ) -> Task:
        # Create task with the authenticated user as owner
        task = Task(
            **task_data.model_dump(),
            user_id=user_id
        )

        try:
            session.add(task)
            session.commit()
            session.refresh(task)
        except Exception as e:
            session.rollback()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to create task: {str(e)}"
            )

        return task

    @classmethod
    def get_user_tasks(
        cls,
        user_id: int,
        session: Session
    ) -> List[Task]:
        # Get all tasks belonging to the authenticated user
        statement = select(Task).where(Task.user_id == user_id)
        tasks = session.exec(statement).all()

        return tasks

    @classmethod
    def get_task_by_id(
        cls,
        task_id: int,
        user_id: int,
        session: Session
    ) -> Task:
        # Verify that the task exists and belongs to the user
        task = verify_task_owner(session, task_id, user_id)

        return task

    @classmethod
    def update_task(
        cls,
        task_id: int,
        task_update: TaskUpdate,
        user_id: int,
        session: Session
    ) -> Task:
        # Verify that the task exists and belongs to the user
        task = verify_task_owner(session, task_id, user_id)

        # Update task with provided data
        update_data = task_update.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(task, field, value)

        session.add(task)
        session.commit()
        session.refresh(task)

        return task

    @classmethod
    def delete_task(
        cls,
        task_id: int,
        user_id: int,
        session: Session
    ) -> bool:
        # Verify that the task exists and belongs to the user
        task = verify_task_owner(session, task_id, user_id)

        session.delete(task)
        session.commit()

        return True