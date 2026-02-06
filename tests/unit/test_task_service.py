"""
Unit tests for TaskService.
"""

import pytest
from todo_app.services.task_service import TaskService
from todo_app.models.task import Task


class TestTaskService:
    """Test cases for the TaskService."""

    def test_initial_state(self):
        """Test that TaskService starts with empty storage and ID counter."""
        service = TaskService()
        assert service.get_task_count() == 0
        assert len(service.get_all_tasks()) == 0

    def test_add_task_success(self):
        """Test adding a task successfully."""
        service = TaskService()
        task = service.add_task("Test task")

        assert task.id == 1
        assert task.description == "Test task"
        assert task.status is False
        assert service.get_task_count() == 1

        tasks = service.get_all_tasks()
        assert len(tasks) == 1
        assert tasks[0] == task

    def test_add_task_with_long_description_fails(self):
        """Test that adding a task with long description fails."""
        service = TaskService()
        long_description = "x" * 501

        with pytest.raises(ValueError, match="Description must not exceed 500 characters"):
            service.add_task(long_description)

    def test_add_task_with_empty_description_fails(self):
        """Test that adding a task with empty description fails."""
        service = TaskService()

        with pytest.raises(ValueError, match="Description cannot be empty or contain only whitespace"):
            service.add_task("")

        with pytest.raises(ValueError, match="Description cannot be empty or contain only whitespace"):
            service.add_task("   ")

    def test_get_all_tasks_empty(self):
        """Test getting all tasks when none exist."""
        service = TaskService()
        tasks = service.get_all_tasks()
        assert tasks == []
        assert len(tasks) == 0

    def test_get_task_by_id_exists(self):
        """Test getting a task by ID that exists."""
        service = TaskService()
        added_task = service.add_task("Test task")

        retrieved_task = service.get_task_by_id(1)
        assert retrieved_task is not None
        assert retrieved_task.id == 1
        assert retrieved_task.description == "Test task"

    def test_get_task_by_id_not_exists(self):
        """Test getting a task by ID that doesn't exist."""
        service = TaskService()
        service.add_task("Test task")

        retrieved_task = service.get_task_by_id(999)
        assert retrieved_task is None

    def test_get_task_by_id_invalid(self):
        """Test getting a task by invalid ID."""
        service = TaskService()
        service.add_task("Test task")

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.get_task_by_id(-1)

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.get_task_by_id(0)

    def test_update_task_status_success(self):
        """Test updating task status successfully."""
        service = TaskService()
        task = service.add_task("Test task")

        updated_task = service.update_task_status(1, True)
        assert updated_task is not None
        assert updated_task.id == 1
        assert updated_task.status is True

        # Verify the status was actually updated in storage
        retrieved_task = service.get_task_by_id(1)
        assert retrieved_task.status is True

    def test_update_task_status_not_exists(self):
        """Test updating status of a task that doesn't exist."""
        service = TaskService()
        service.add_task("Test task")

        result = service.update_task_status(999, True)
        assert result is None

    def test_update_task_status_invalid_status(self):
        """Test updating task status with invalid status."""
        service = TaskService()
        task = service.add_task("Test task")

        with pytest.raises(ValueError, match="Status must be a boolean value"):
            service.update_task_status(1, "completed")

    def test_update_task_status_invalid_id(self):
        """Test updating task status with invalid ID."""
        service = TaskService()
        task = service.add_task("Test task")

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.update_task_status(-1, True)

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.update_task_status(0, True)

    def test_update_task_description_success(self):
        """Test updating task description successfully."""
        service = TaskService()
        task = service.add_task("Test task")

        updated_task = service.update_task_description(1, "Updated task")
        assert updated_task is not None
        assert updated_task.id == 1
        assert updated_task.description == "Updated task"

        # Verify the description was actually updated in storage
        retrieved_task = service.get_task_by_id(1)
        assert retrieved_task.description == "Updated task"

    def test_update_task_description_not_exists(self):
        """Test updating description of a task that doesn't exist."""
        service = TaskService()
        service.add_task("Test task")

        result = service.update_task_description(999, "Updated task")
        assert result is None

    def test_update_task_description_empty_fails(self):
        """Test that updating task description to empty fails."""
        service = TaskService()
        task = service.add_task("Test task")

        with pytest.raises(ValueError, match="Description cannot be empty or contain only whitespace"):
            service.update_task_description(1, "")

        with pytest.raises(ValueError, match="Description cannot be empty or contain only whitespace"):
            service.update_task_description(1, "   ")

    def test_update_task_description_long_fails(self):
        """Test that updating task description to a long one fails."""
        service = TaskService()
        task = service.add_task("Test task")
        long_description = "x" * 501

        with pytest.raises(ValueError, match="Description must not exceed 500 characters"):
            service.update_task_description(1, long_description)

    def test_update_task_description_invalid_id(self):
        """Test updating task description with invalid ID."""
        service = TaskService()
        task = service.add_task("Test task")

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.update_task_description(-1, "Updated task")

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.update_task_description(0, "Updated task")

    def test_delete_task_success(self):
        """Test deleting a task successfully."""
        service = TaskService()
        task = service.add_task("Test task")

        result = service.delete_task(1)
        assert result is True
        assert service.get_task_count() == 0

        # Verify the task no longer exists
        retrieved_task = service.get_task_by_id(1)
        assert retrieved_task is None

    def test_delete_task_not_exists(self):
        """Test deleting a task that doesn't exist."""
        service = TaskService()
        service.add_task("Test task")

        result = service.delete_task(999)
        assert result is False
        assert service.get_task_count() == 1

    def test_delete_task_invalid_id(self):
        """Test deleting task with invalid ID."""
        service = TaskService()
        service.add_task("Test task")

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.delete_task(-1)

        with pytest.raises(ValueError, match="Task ID must be a positive integer"):
            service.delete_task(0)

    def test_task_id_sequential_generation(self):
        """Test that task IDs are generated sequentially."""
        service = TaskService()

        task1 = service.add_task("Task 1")
        task2 = service.add_task("Task 2")
        task3 = service.add_task("Task 3")

        assert task1.id == 1
        assert task2.id == 2
        assert task3.id == 3

        # Verify all tasks exist
        tasks = service.get_all_tasks()
        assert len(tasks) == 3

        task_ids = [task.id for task in tasks]
        assert 1 in task_ids
        assert 2 in task_ids
        assert 3 in task_ids