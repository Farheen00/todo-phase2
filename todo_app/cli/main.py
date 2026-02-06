"""
Main CLI Application
Menu-driven interface for the todo application.
"""

from typing import Optional
from ..services.task_service import TaskService


class TodoAppCLI:
    """
    Main CLI class for the todo application.
    Provides menu-driven interface for all task operations.
    """

    def __init__(self):
        """Initialize the CLI application with a TaskService instance."""
        self.task_service = TaskService()
        self.running = True

    def display_menu(self):
        """Display the main menu options to the user."""
        print("\n" + "="*40)
        print("         TODO APPLICATION")
        print("="*40)
        print("1. Add Task")
        print("2. View Tasks")
        print("3. Update Task")
        print("4. Delete Task")
        print("5. Mark Task Complete/Incomplete")
        print("6. Exit")
        print("-"*40)

    def get_user_choice(self) -> str:
        """
        Get user's menu choice.

        Returns:
            str: The user's menu choice
        """
        try:
            choice = input("Choose an option (1-6): ").strip()
            return choice
        except (EOFError, KeyboardInterrupt):
            print("\n\nExiting application...")
            return "6"

    def handle_add_task(self):
        """Handle the 'Add Task' menu option."""
        try:
            description = input("Enter task description: ").strip()

            # Validate description is not empty
            if not description:
                print("Error: Task description cannot be empty.")
                return

            # Validate description length
            if len(description) > 500:
                print("Error: Task description cannot exceed 500 characters.")
                return

            task = self.task_service.add_task(description)
            print(f"Task added successfully with ID: {task.id}")
        except ValueError as e:
            print(f"Error: {str(e)}")
        except Exception as e:
            print(f"An unexpected error occurred: {str(e)}")

    def handle_view_tasks(self):
        """Handle the 'View Tasks' menu option."""
        tasks = self.task_service.get_all_tasks()

        if not tasks:
            print("\nNo tasks in the list.")
            return

        print("\nTasks:")
        for task in tasks:
            status_symbol = "X" if task.status else " "
            print(f"{task.id}. [{status_symbol}] {task.description}")

    def handle_update_task(self):
        """Handle the 'Update Task' menu option."""
        if self.task_service.get_task_count() == 0:
            print("No tasks available to update.")
            return

        try:
            task_id_input = input("Enter task ID to update: ").strip()
            if not task_id_input:
                print("Error: Task ID cannot be empty.")
                return

            task_id = int(task_id_input)

            # Check if task exists
            task = self.task_service.get_task_by_id(task_id)
            if not task:
                print(f"Error: Task with ID {task_id} does not exist.")
                return

            new_description = input(f"Enter new description (current: '{task.description}'): ").strip()

            # Validate description is not empty
            if not new_description:
                print("Error: Task description cannot be empty.")
                return

            # Validate description length
            if len(new_description) > 500:
                print("Error: Task description cannot exceed 500 characters.")
                return

            updated_task = self.task_service.update_task_description(task_id, new_description)
            if updated_task:
                print(f"Task {task_id} updated successfully.")
            else:
                print(f"Error: Failed to update task {task_id}.")
        except ValueError as e:
            if "invalid literal" in str(e):
                print("Error: Task ID must be a valid integer.")
            else:
                print(f"Error: {str(e)}")
        except Exception as e:
            print(f"An unexpected error occurred: {str(e)}")

    def handle_delete_task(self):
        """Handle the 'Delete Task' menu option."""
        if self.task_service.get_task_count() == 0:
            print("No tasks available to delete.")
            return

        try:
            task_id_input = input("Enter task ID to delete: ").strip()
            if not task_id_input:
                print("Error: Task ID cannot be empty.")
                return

            task_id = int(task_id_input)

            # Check if task exists
            task = self.task_service.get_task_by_id(task_id)
            if not task:
                print(f"Error: Task with ID {task_id} does not exist.")
                return

            success = self.task_service.delete_task(task_id)
            if success:
                print(f"Task {task_id} deleted successfully.")
            else:
                print(f"Error: Failed to delete task {task_id}.")
        except ValueError as e:
            if "invalid literal" in str(e):
                print("Error: Task ID must be a valid integer.")
            else:
                print(f"Error: {str(e)}")
        except Exception as e:
            print(f"An unexpected error occurred: {str(e)}")

    def handle_mark_task_status(self):
        """Handle the 'Mark Task Complete/Incomplete' menu option."""
        if self.task_service.get_task_count() == 0:
            print("No tasks available to mark.")
            return

        try:
            task_id_input = input("Enter task ID to mark: ").strip()
            if not task_id_input:
                print("Error: Task ID cannot be empty.")
                return

            task_id = int(task_id_input)

            # Check if task exists
            task = self.task_service.get_task_by_id(task_id)
            if not task:
                print(f"Error: Task with ID {task_id} does not exist.")
                return

            # Get status choice
            status_choice = input(f"Mark task '{task.description}' as (C)omplete or (I)ncomplete? ").strip().upper()

            if status_choice in ['C', 'COMPLETE']:
                new_status = True
            elif status_choice in ['I', 'INCOMPLETE']:
                new_status = False
            else:
                print("Error: Invalid choice. Please enter 'C' for complete or 'I' for incomplete.")
                return

            updated_task = self.task_service.update_task_status(task_id, new_status)
            if updated_task:
                status_text = "complete" if new_status else "incomplete"
                print(f"Task {task_id} marked as {status_text} successfully.")
            else:
                print(f"Error: Failed to update task {task_id} status.")
        except ValueError as e:
            if "invalid literal" in str(e):
                print("Error: Task ID must be a valid integer.")
            else:
                print(f"Error: {str(e)}")
        except Exception as e:
            print(f"An unexpected error occurred: {str(e)}")

    def handle_exit(self):
        """Handle the 'Exit' menu option."""
        print("Thank you for using the Todo Application!")
        self.running = False

    def run(self):
        """Run the main application loop."""
        print("Welcome to the Todo Application!")

        while self.running:
            self.display_menu()
            choice = self.get_user_choice()

            if choice == "1":
                self.handle_add_task()
            elif choice == "2":
                self.handle_view_tasks()
            elif choice == "3":
                self.handle_update_task()
            elif choice == "4":
                self.handle_delete_task()
            elif choice == "5":
                self.handle_mark_task_status()
            elif choice == "6":
                self.handle_exit()
            else:
                print("Invalid option. Please choose a number between 1 and 6.")


def main():
    """Main entry point for the application."""
    app = TodoAppCLI()
    app.run()


if __name__ == "__main__":
    main()