"""
Task Service
Business logic for task operations (add, update, delete, etc.).
All data is stored in-memory during the application session.
"""

from typing import List, Optional
from ..models.task import Task


class TaskService:
    """
    Service class for managing tasks in-memory.
    Provides methods for all task operations as specified in the requirements.
    """

    def __init__(self):
        """Initialize the TaskService with an empty in-memory storage."""
        self._tasks = {}  # Dictionary to store tasks with ID as key
        self._next_id = 1  # Counter for generating unique IDs

    def add_task(self, description: str) -> Task:
        """
        Add a new task with the given description.

        Args:
            description (str): Description of the task

        Returns:
            Task: The created task with a unique ID

        Raises:
            ValueError: If description is empty or contains only whitespace
        """
        # Validate description
        if not description or description.strip() == "":
            raise ValueError("Description cannot be empty or contain only whitespace")

        if len(description) > 500:
            raise ValueError("Description must not exceed 500 characters")

        # Create task with next available ID
        task_id = self._next_id
        task = Task(task_id=task_id, description=description, status=False)

        # Add to storage
        self._tasks[task_id] = task

        # Increment next ID
        self._next_id += 1

        return task

    def get_all_tasks(self) -> List[Task]:
        """
        Retrieve all tasks in the system.

        Returns:
            List[Task]: List of all tasks, or empty list if no tasks exist
        """
        return list(self._tasks.values())

    def get_task_by_id(self, task_id: int) -> Optional[Task]:
        """
        Retrieve a task by its ID.

        Args:
            task_id (int): ID of the task to retrieve

        Returns:
            Task: The task with the given ID, or None if not found
        """
        if not isinstance(task_id, int) or task_id <= 0:
            raise ValueError("Task ID must be a positive integer")

        return self._tasks.get(task_id)

    def update_task_status(self, task_id: int, status: bool) -> Optional[Task]:
        """
        Update the completion status of a task.

        Args:
            task_id (int): ID of the task to update
            status (bool): New completion status

        Returns:
            Task: The updated task, or None if task with given ID doesn't exist

        Raises:
            ValueError: If status is not a boolean value or task_id is invalid
        """
        if not isinstance(task_id, int) or task_id <= 0:
            raise ValueError("Task ID must be a positive integer")

        if not isinstance(status, bool):
            raise ValueError("Status must be a boolean value")

        task = self._tasks.get(task_id)
        if task:
            # Create a new task with updated status
            updated_task = Task(task_id=task.id, description=task.description, status=status)
            self._tasks[task_id] = updated_task
            return updated_task
        return None

    def update_task_description(self, task_id: int, description: str) -> Optional[Task]:
        """
        Update the description of a task.

        Args:
            task_id (int): ID of the task to update
            description (str): New description for the task

        Returns:
            Task: The updated task, or None if task with given ID doesn't exist

        Raises:
            ValueError: If description is empty or contains only whitespace, or task_id is invalid
        """
        if not isinstance(task_id, int) or task_id <= 0:
            raise ValueError("Task ID must be a positive integer")

        # Validate description
        if not description or description.strip() == "":
            raise ValueError("Description cannot be empty or contain only whitespace")

        if len(description) > 500:
            raise ValueError("Description must not exceed 500 characters")

        task = self._tasks.get(task_id)
        if task:
            # Create a new task with updated description
            updated_task = Task(task_id=task.id, description=description, status=task.status)
            self._tasks[task_id] = updated_task
            return updated_task
        return None

    def delete_task(self, task_id: int) -> bool:
        """
        Delete a task by its ID.

        Args:
            task_id (int): ID of the task to delete

        Returns:
            bool: True if task was deleted, False if task with given ID doesn't exist

        Raises:
            ValueError: If task_id is invalid
        """
        if not isinstance(task_id, int) or task_id <= 0:
            raise ValueError("Task ID must be a positive integer")

        if task_id in self._tasks:
            del self._tasks[task_id]
            return True
        return False

    def get_task_count(self) -> int:
        """
        Get the total number of tasks.

        Returns:
            int: Number of tasks in the system
        """
        return len(self._tasks)