# API Contract: Todo Application CLI Interface

## Overview
This contract defines the interface between the user and the Todo application CLI. Since this is a console application, the "API" represents the user interaction patterns and expected behaviors.

## Operations

### Add Task
- **Input**: User selects option to add task, then provides task description
- **Success Response**: Task is added to in-memory list with unique ID, confirmation message displayed
- **Error Responses**:
  - Empty description: Error message displayed, task not added
  - System full (50+ tasks): Error message displayed

### View Tasks
- **Input**: User selects option to view tasks
- **Success Response**: All tasks displayed with ID, status (✓/○), and description
- **Error Responses**:
  - No tasks exist: Message indicating empty list displayed

### Update Task
- **Input**: User selects option to update task, provides task ID and new description
- **Success Response**: Task description updated, confirmation message displayed
- **Error Responses**:
  - Invalid task ID: Error message displayed, no changes made
  - Empty description: Error message displayed, no changes made

### Delete Task
- **Input**: User selects option to delete task, provides task ID
- **Success Response**: Task removed from list, confirmation message displayed
- **Error Responses**:
  - Invalid task ID: Error message displayed, no changes made

### Mark Task Complete/Incomplete
- **Input**: User selects option to mark task, provides task ID and completion status
- **Success Response**: Task status updated, confirmation message displayed
- **Error Responses**:
  - Invalid task ID: Error message displayed, no changes made

### Exit Application
- **Input**: User selects option to exit
- **Response**: Application terminates gracefully