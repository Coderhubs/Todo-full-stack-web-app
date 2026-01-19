from sqlmodel import Session
from models import User, Task
from fastapi import HTTPException


def verify_task_owner(session: Session, task_id: int, user_id: int) -> Task:
    """
    Verify that the task belongs to the authenticated user
    """
    task = session.get(Task, task_id)

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if task.user_id != user_id:
        raise HTTPException(
            status_code=403,
            detail="Not authorized to access this task"
        )

    return task