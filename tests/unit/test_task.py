"""
Unit tests for Task model.
"""

import pytest
from todo_app.models.task import Task


class TestTask:
    """Test cases for the Task model."""

    def test_create_task_success(self):
        """Test creating a task with valid parameters."""
        task = Task(task_id=1, description="Test task", status=False)
        assert task.id == 1
        assert task.description == "Test task"
        assert task.status is False

    def test_create_task_defaults(self):
        """Test creating a task with default status (False)."""
        task = Task(task_id=1, description="Test task")
        assert task.id == 1
        assert task.description == "Test task"
        assert task.status is False

    def test_create_task_completed(self):
        """Test creating a task with completed status."""
        task = Task(task_id=1, description="Test task", status=True)
        assert task.id == 1
        assert task.description == "Test task"
        assert task.status is True

    def test_create_task_empty_description_fails(self):
        """Test that creating a task with empty description raises ValueError."""
        with pytest.raises(ValueError, match="Description cannot be empty or contain only whitespace"):
            Task(task_id=1, description="")

    def test_create_task_whitespace_description_fails(self):
        """Test that creating a task with whitespace-only description raises ValueError."""
        with pytest.raises(ValueError, match="Description cannot be empty or contain only whitespace"):
            Task(task_id=1, description="   ")

    def test_create_task_long_description_fails(self):
        """Test that creating a task with description exceeding 500 chars raises ValueError."""
        long_description = "x" * 501
        with pytest.raises(ValueError, match="Description must not exceed 500 characters"):
            Task(task_id=1, description=long_description)

    def test_create_task_invalid_id_fails(self):
        """Test that creating a task with invalid ID raises ValueError."""
        with pytest.raises(ValueError, match="ID must be a positive integer"):
            Task(task_id=0, description="Test task")

        with pytest.raises(ValueError, match="ID must be a positive integer"):
            Task(task_id=-1, description="Test task")

        with pytest.raises(ValueError, match="ID must be a positive integer"):
            Task(task_id="1", description="Test task")

    def test_create_task_invalid_status_fails(self):
        """Test that creating a task with invalid status raises ValueError."""
        with pytest.raises(ValueError, match="Status must be a boolean value"):
            Task(task_id=1, description="Test task", status="completed")

    def test_task_repr(self):
        """Test string representation of Task."""
        task = Task(task_id=1, description="Test task", status=True)
        expected = "Task(id=1, description='Test task', status=True)"
        assert repr(task) == expected

    def test_task_equality(self):
        """Test equality comparison between Task instances."""
        task1 = Task(task_id=1, description="Test task", status=True)
        task2 = Task(task_id=1, description="Test task", status=True)
        task3 = Task(task_id=2, description="Test task", status=True)

        assert task1 == task2
        assert task1 != task3
        assert task1 != "not a task"

    def test_task_to_dict(self):
        """Test converting Task to dictionary."""
        task = Task(task_id=1, description="Test task", status=True)
        expected_dict = {
            "id": 1,
            "description": "Test task",
            "status": True
        }
        assert task.to_dict() == expected_dict

    def test_task_from_dict(self):
        """Test creating Task from dictionary."""
        data = {
            "id": 1,
            "description": "Test task",
            "status": True
        }
        task = Task.from_dict(data)
        assert task.id == 1
        assert task.description == "Test task"
        assert task.status is True