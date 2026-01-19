from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from auth import get_current_user
from database import get_session
from models import Task, TaskCreate, TaskPublic, User, TaskUpdate
from services.task_service import TaskService
from typing import List

router = APIRouter()


@router.post("/", response_model=TaskPublic)
def create_task(
    task_data: TaskCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the authenticated user
    """
    task = TaskService.create_task(task_data, current_user.id, session)

    # Refresh the task to ensure all fields are loaded before session closes
    session.refresh(task)

    # Convert the task to the public model to ensure proper serialization
    return TaskPublic.model_validate(task)


@router.get("/", response_model=List[TaskPublic])
def get_tasks(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get all tasks for the authenticated user
    """
    tasks = TaskService.get_user_tasks(current_user.id, session)

    # Convert tasks to public models
    return [TaskPublic.model_validate(task) for task in tasks]


@router.get("/{task_id}", response_model=TaskPublic)
def get_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get a specific task by ID for the authenticated user
    """
    task = TaskService.get_task_by_id(task_id, current_user.id, session)

    # Convert task to public model
    return TaskPublic.model_validate(task)


@router.put("/{task_id}", response_model=TaskPublic)
def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a specific task by ID for the authenticated user
    """
    task = TaskService.update_task(task_id, task_update, current_user.id, session)

    # Convert task to public model
    return TaskPublic.model_validate(task)


@router.delete("/{task_id}")
def delete_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task by ID for the authenticated user
    """
    success = TaskService.delete_task(task_id, current_user.id, session)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete task"
        )

    return {"message": "Task deleted successfully"}


@router.patch("/{task_id}/complete")
def toggle_task_completion(
    task_id: int,
    task_update: TaskUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a task
    """
    task = TaskService.update_task(task_id, task_update, current_user.id, session)

    # Convert task to public model
    return TaskPublic.model_validate(task)