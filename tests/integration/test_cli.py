"""
Integration tests for CLI functionality.
"""

import io
import sys
from contextlib import redirect_stdout, redirect_stderr
import pytest
from todo_app.cli.main import TodoAppCLI


class TestCLI:
    """Integration tests for the CLI application."""

    def test_add_and_view_task(self):
        """Test adding a task and then viewing it."""
        cli = TodoAppCLI()

        # Add a task
        cli.task_service.add_task("Test task for integration")

        # Capture output when viewing tasks
        f = io.StringIO()
        with redirect_stdout(f):
            cli.handle_view_tasks()

        output = f.getvalue()
        assert "Test task for integration" in output
        assert "[ ]" in output  # Incomplete status

    def test_add_and_mark_complete(self):
        """Test adding a task and marking it as complete."""
        cli = TodoAppCLI()

        # Add a task
        task = cli.task_service.add_task("Task to mark complete")

        # Mark the task as complete
        updated_task = cli.task_service.update_task_status(task.id, True)
        assert updated_task is not None
        assert updated_task.status is True

        # Verify in the task service
        retrieved_task = cli.task_service.get_task_by_id(task.id)
        assert retrieved_task.status is True

    def test_add_and_update_description(self):
        """Test adding a task and updating its description."""
        cli = TodoAppCLI()

        # Add a task
        task = cli.task_service.add_task("Original description")

        # Update the task description
        updated_task = cli.task_service.update_task_description(task.id, "Updated description")
        assert updated_task is not None
        assert updated_task.description == "Updated description"

        # Verify in the task service
        retrieved_task = cli.task_service.get_task_by_id(task.id)
        assert retrieved_task.description == "Updated description"

    def test_add_and_delete_task(self):
        """Test adding a task and then deleting it."""
        cli = TodoAppCLI()

        # Add a task
        task = cli.task_service.add_task("Task to delete")
        assert cli.task_service.get_task_count() == 1

        # Delete the task
        result = cli.task_service.delete_task(task.id)
        assert result is True
        assert cli.task_service.get_task_count() == 0

        # Verify the task no longer exists
        retrieved_task = cli.task_service.get_task_by_id(task.id)
        assert retrieved_task is None

    def test_view_empty_list_message(self):
        """Test that viewing an empty list shows appropriate message."""
        cli = TodoAppCLI()

        f = io.StringIO()
        with redirect_stdout(f):
            cli.handle_view_tasks()

        output = f.getvalue()
        assert "No tasks in the list" in output

    def test_invalid_task_id_error_handling(self):
        """Test error handling for invalid task IDs."""
        cli = TodoAppCLI()

        # Try to get a non-existent task
        result = cli.task_service.get_task_by_id(999)
        assert result is None

        # Try to update a non-existent task
        result = cli.task_service.update_task_status(999, True)
        assert result is None

        # Try to delete a non-existent task
        result = cli.task_service.delete_task(999)
        assert result is False

    def test_task_validation_error_handling(self):
        """Test error handling for invalid task data."""
        cli = TodoAppCLI()

        # Try to add a task with empty description
        with pytest.raises(ValueError):
            cli.task_service.add_task("")

        # Try to update a task with empty description
        task = cli.task_service.add_task("Test task")
        with pytest.raises(ValueError):
            cli.task_service.update_task_description(task.id, "")