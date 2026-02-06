from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List
import uuid

from .deps import get_current_user
from ..models.todo import Todo, TodoCreate, TodoUpdate, TodoResponse
from ..models.user import User
from ..config.database import get_session
from ..services.todo_service import (
    create_todo, get_todos_by_user, get_todo_by_id,
    update_todo, delete_todo, toggle_todo_completion
)

todo_router = APIRouter()

@todo_router.get("/", response_model=List[TodoResponse])
def read_todos(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get all todos for the authenticated user."""
    todos = get_todos_by_user(session=session, user_id=current_user.id)
    return todos

@todo_router.post("/", response_model=TodoResponse)
def create_todo_endpoint(
    todo_create: TodoCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Create a new todo for the authenticated user."""
    todo = create_todo(
        session=session,
        todo_create=todo_create,
        user_id=current_user.id
    )
    return todo

@todo_router.get("/{todo_id}", response_model=TodoResponse)
def read_todo(
    todo_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get a specific todo for the authenticated user."""
    todo = get_todo_by_id(
        session=session,
        todo_id=todo_id,
        user_id=current_user.id
    )
    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return todo

@todo_router.put("/{todo_id}", response_model=TodoResponse)
def update_todo_endpoint(
    todo_id: uuid.UUID,
    todo_update: TodoUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update a specific todo for the authenticated user."""
    todo = update_todo(
        session=session,
        todo_id=todo_id,
        todo_update=todo_update,
        user_id=current_user.id
    )
    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return todo

@todo_router.delete("/{todo_id}")
def delete_todo_endpoint(
    todo_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Delete a specific todo for the authenticated user."""
    success = delete_todo(
        session=session,
        todo_id=todo_id,
        user_id=current_user.id
    )
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return {"message": "Todo deleted successfully"}

@todo_router.patch("/{todo_id}/toggle-complete", response_model=TodoResponse)
def toggle_todo_complete(
    todo_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Toggle the completion status of a specific todo for the authenticated user."""
    todo = toggle_todo_completion(
        session=session,
        todo_id=todo_id,
        user_id=current_user.id
    )
    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )
    return todo