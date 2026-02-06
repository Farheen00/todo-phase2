"""
Task Model
Represents a single todo item with ID, description, and completion status.
"""

from typing import Optional


class Task:
    """
    Represents a single todo item with ID, description, and completion status.

    Fields:
    - id: Integer (required) - Unique identifier for the task within the application session
    - description: String (required, non-empty) - Text content of the task
    - status: Boolean (required) - Indicates whether the task is complete (True) or incomplete (False)
    """

    def __init__(self, task_id: int, description: str, status: bool = False):
        """
        Initialize a Task instance.

        Args:
            task_id (int): Unique identifier for the task
            description (str): Description of the task
            status (bool): Completion status of the task (default: False)

        Raises:
            ValueError: If description is empty or contains only whitespace
        """
        if not description or description.strip() == "":
            raise ValueError("Description cannot be empty or contain only whitespace")

        if len(description) > 500:
            raise ValueError("Description must not exceed 500 characters")

        if not isinstance(task_id, int) or task_id <= 0:
            raise ValueError("ID must be a positive integer")

        if not isinstance(status, bool):
            raise ValueError("Status must be a boolean value")

        self.id = task_id
        self.description = description.strip()
        self.status = status

    def __repr__(self) -> str:
        """Return string representation of the Task."""
        return f"Task(id={self.id}, description='{self.description}', status={self.status})"

    def __eq__(self, other) -> bool:
        """Check equality between Task instances."""
        if not isinstance(other, Task):
            return False
        return (self.id == other.id and
                self.description == other.description and
                self.status == other.status)

    def to_dict(self) -> dict:
        """Convert Task instance to dictionary."""
        return {
            "id": self.id,
            "description": self.description,
            "status": self.status
        }

    @classmethod
    def from_dict(cls, data: dict):
        """Create Task instance from dictionary."""
        return cls(
            task_id=data["id"],
            description=data["description"],
            status=data["status"]
        )