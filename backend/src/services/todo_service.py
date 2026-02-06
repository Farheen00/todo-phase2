from sqlmodel import Session, select
from typing import List, Optional
import uuid
from datetime import datetime

from ..models.todo import Todo, TodoCreate, TodoUpdate
from ..models.user import User

def create_todo(*, session: Session, todo_create: TodoCreate, user_id: uuid.UUID) -> Todo:
    """Create a new todo for the authenticated user."""
    db_todo = Todo(
        title=todo_create.title,
        description=todo_create.description,
        completed=todo_create.completed,
        user_id=user_id
    )
    session.add(db_todo)
    session.commit()
    session.refresh(db_todo)
    return db_todo

def get_todos_by_user(*, session: Session, user_id: uuid.UUID) -> List[Todo]:
    """Get all todos for the authenticated user."""
    statement = select(Todo).where(Todo.user_id == user_id)
    results = session.exec(statement)
    return results.all()

def get_todo_by_id(*, session: Session, todo_id: uuid.UUID, user_id: uuid.UUID) -> Optional[Todo]:
    """Get a specific todo by ID for the authenticated user."""
    statement = select(Todo).where(Todo.id == todo_id, Todo.user_id == user_id)
    result = session.exec(statement).first()
    return result

def update_todo(*, session: Session, todo_id: uuid.UUID, todo_update: TodoUpdate, user_id: uuid.UUID) -> Optional[Todo]:
    """Update a specific todo for the authenticated user."""
    db_todo = get_todo_by_id(session=session, todo_id=todo_id, user_id=user_id)
    if not db_todo:
        return None

    update_data = todo_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_todo, field, value)

    db_todo.updated_at = datetime.utcnow()
    session.add(db_todo)
    session.commit()
    session.refresh(db_todo)
    return db_todo

def delete_todo(*, session: Session, todo_id: uuid.UUID, user_id: uuid.UUID) -> bool:
    """Delete a specific todo for the authenticated user."""
    db_todo = get_todo_by_id(session=session, todo_id=todo_id, user_id=user_id)
    if not db_todo:
        return False

    session.delete(db_todo)
    session.commit()
    return True

def toggle_todo_completion(*, session: Session, todo_id: uuid.UUID, user_id: uuid.UUID) -> Optional[Todo]:
    """Toggle the completion status of a specific todo for the authenticated user."""
    db_todo = get_todo_by_id(session=session, todo_id=todo_id, user_id=user_id)
    if not db_todo:
        return None

    db_todo.completed = not db_todo.completed
    db_todo.updated_at = datetime.utcnow()
    session.add(db_todo)
    session.commit()
    session.refresh(db_todo)
    return db_todo