# Data Model: Phase I Todo Application

## Task Entity

**Name**: Task
**Description**: Represents a single todo item with ID, description, and completion status

### Fields
- **id**: Integer (required)
  - Unique identifier for the task within the application session
  - Auto-generated as sequential integers starting from 1
  - Used for all operations that target a specific task

- **description**: String (required, non-empty)
  - Text content of the task that describes what needs to be done
  - Must be non-empty (validation required)
  - Maximum length: 500 characters (to maintain display readability)

- **status**: Boolean (required)
  - Indicates whether the task is complete (True) or incomplete (False)
  - Default value: False (new tasks are incomplete by default)

### Validation Rules
- ID must be a positive integer
- Description must not be empty or contain only whitespace
- Description must not exceed 500 characters
- Status must be a boolean value (True/False)

### State Transitions
- New Task: status = False (default)
- Mark Complete: status transitions from False → True
- Mark Incomplete: status transitions from True → False

### Relationships
- The Task entity exists independently (no relationships with other entities in Phase I)
- All tasks are stored in a single in-memory collection during the application session