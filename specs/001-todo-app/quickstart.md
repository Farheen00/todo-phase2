# Quickstart Guide: Phase I Todo Application

## Getting Started

This guide will help you set up and run the Phase I Todo Application.

### Prerequisites

- Python 3.11 or higher
- pip (Python package installer)

### Setup

1. Clone or navigate to the project directory
2. Install dependencies (if any):
   ```bash
   pip install -r requirements.txt
   ```
   (Note: For Phase I, only standard library is used, so no external dependencies are required)

### Running the Application

1. Execute the main CLI application:
   ```bash
   python -m todo_app.cli.main
   ```

   Or if the project is set up as a module:
   ```bash
   python -m todo_app
   ```

### Using the Application

The application provides a menu-based interface:

1. **Add Task**: Enter option 1, then provide the task description
2. **View Tasks**: Enter option 2 to see all tasks with their completion status
3. **Update Task**: Enter option 3, provide task ID and new description
4. **Delete Task**: Enter option 4, provide task ID to remove
5. **Mark Complete/Incomplete**: Enter option 5, provide task ID and status
6. **Exit**: Enter option 6 to quit the application

### Example Usage

```
Welcome to the Todo Application!
1. Add Task
2. View Tasks
3. Update Task
4. Delete Task
5. Mark Task Complete/Incomplete
6. Exit
Choose an option: 1
Enter task description: Buy groceries
Task added successfully with ID: 1

Choose an option: 2
Tasks:
1. [○] Buy groceries
```

### Troubleshooting

- If you get a "module not found" error, ensure you're running Python from the project root directory
- If the application doesn't start, verify you have Python 3.11+ installed
- For any operation, if you enter invalid input, the application will display an appropriate error message