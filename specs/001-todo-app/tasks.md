---
description: "Task list for Phase I Todo Application implementation"
---

# Tasks: Phase I Todo Application

**Input**: Design documents from `/specs/001-todo-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Constitution Compliance**: All tasks MUST adhere to Evolution of Todo Constitution requirements:
- Spec-Driven Development: No implementation without approved specs and tasks
- Agent Behavior: No manual coding, no feature invention, no deviation from specs
- Phase Governance: Strict adherence to phase specifications
- Technology Stack: Python, FastAPI, SQLModel, Neon DB, Next.js, OpenAI Agents SDK, MCP, Docker
- Quality Principles: Clean architecture, stateless services, separation of concerns, cloud-native readiness

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `todo_app/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per implementation plan in todo_app/
- [x] T002 [P] Create directory structure: todo_app/{__init__.py,models/__init__.py,services/__init__.py,cli/__init__.py}
- [x] T003 [P] Create tests directory structure: tests/{__init__.py,unit/__init__.py,integration/__init__.py}
- [x] T004 Create requirements.txt and pyproject.toml with Python 3.11 specification
- [x] T005 Create README.md with project description and setup instructions

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 [P] Create Task model in todo_app/models/task.py with ID, description, and status fields as specified in data-model.md
- [x] T007 [P] Create TaskService in todo_app/services/task_service.py with in-memory storage as specified in plan.md
- [x] T008 Create base CLI menu structure in todo_app/cli/main.py with menu loop as specified in plan.md
- [x] T009 Implement error handling infrastructure in todo_app/services/task_service.py for invalid inputs as specified in spec.md

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Add New Tasks (Priority: P1) 🎯 MVP

**Goal**: Enable users to add new tasks with descriptions to the in-memory list with proper validation

**Independent Test**: Can be fully tested by launching the application, selecting the add task option, entering a task description, and verifying the task appears in the list when viewed.

### Implementation for User Story 1

- [x] T010 [P] [US1] Implement add_task method in todo_app/services/task_service.py with validation for empty descriptions as per spec.md FR-009
- [x] T011 [P] [US1] Create add_task CLI function in todo_app/cli/main.py to handle user input for adding tasks
- [x] T012 [US1] Add "Add Task" option to main menu in todo_app/cli/main.py
- [x] T013 [US1] Implement input validation in CLI for empty descriptions as per spec.md FR-009
- [x] T014 [US1] Add success and error messaging for add task operation as per contracts/cli-contract.md

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Task List (Priority: P2)

**Goal**: Enable users to view all tasks with their completion status in a clear format

**Independent Test**: Can be fully tested by adding tasks, then selecting the view tasks option and verifying all tasks are displayed with their completion status.

### Implementation for User Story 2

- [x] T015 [P] [US2] Implement get_all_tasks method in todo_app/services/task_service.py to retrieve all tasks as specified in spec.md FR-003
- [x] T016 [P] [US2] Create view_tasks CLI function in todo_app/cli/main.py to display all tasks with status
- [x] T017 [US2] Add "View Tasks" option to main menu in todo_app/cli/main.py
- [x] T018 [US2] Implement empty list handling to display appropriate message as per spec.md FR-010 and contracts/cli-contract.md
- [x] T019 [US2] Format task display with ID, status (X/ ), and description as specified in spec.md FR-003

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Mark Tasks Complete/Incomplete (Priority: P3)

**Goal**: Enable users to mark tasks as complete or incomplete by ID as specified in spec.md FR-004

**Independent Test**: Can be fully tested by adding tasks, selecting the mark complete/incomplete option with a valid task ID, and verifying the status changes.

### Implementation for User Story 3

- [x] T020 [P] [US3] Implement update_task_status method in todo_app/services/task_service.py as specified in spec.md FR-004
- [x] T021 [P] [US3] Create mark_task_status CLI function in todo_app/cli/main.py to handle status updates
- [x] T022 [US3] Add "Mark Task Complete/Incomplete" option to main menu in todo_app/cli/main.py
- [x] T023 [US3] Implement validation for task ID existence as per spec.md FR-008
- [x] T024 [US3] Add error handling for invalid task IDs as per contracts/cli-contract.md

**Checkpoint**: At this point, User Stories 1, 2 AND 3 should all work independently

---

## Phase 6: User Story 4 - Update Task Description (Priority: P4)

**Goal**: Enable users to update task descriptions by ID as specified in spec.md FR-005

**Independent Test**: Can be fully tested by adding tasks, selecting the update task option with a valid task ID and new description, and verifying the task text changes.

### Implementation for User Story 4

- [x] T025 [P] [US4] Implement update_task_description method in todo_app/services/task_service.py as specified in spec.md FR-005
- [x] T026 [P] [US4] Create update_task CLI function in todo_app/cli/main.py to handle task updates
- [x] T027 [US4] Add "Update Task" option to main menu in todo_app/cli/main.py
- [x] T028 [US4] Implement validation for task ID existence and non-empty description as per spec.md FR-008 and FR-009
- [x] T029 [US4] Add error handling for invalid task IDs and empty descriptions as per contracts/cli-contract.md

**Checkpoint**: At this point, User Stories 1, 2, 3 AND 4 should all work independently

---

## Phase 7: User Story 5 - Delete Tasks (Priority: P5)

**Goal**: Enable users to delete tasks by ID as specified in spec.md FR-006

**Independent Test**: Can be fully tested by adding tasks, selecting the delete task option with a valid task ID, and verifying the task is removed from the list.

### Implementation for User Story 5

- [x] T030 [P] [US5] Implement delete_task method in todo_app/services/task_service.py as specified in spec.md FR-006
- [x] T031 [P] [US5] Create delete_task CLI function in todo_app/cli/main.py to handle task deletion
- [x] T032 [US5] Add "Delete Task" option to main menu in todo_app/cli/main.py
- [x] T033 [US5] Implement validation for task ID existence as per spec.md FR-008
- [x] T034 [US5] Add error handling for invalid task IDs as per contracts/cli-contract.md

**Checkpoint**: All user stories should now be independently functional

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T035 [P] Add comprehensive error handling throughout CLI menu for all operations
- [x] T036 [P] Add input validation for all user inputs across all features
- [x] T037 Add "Exit" option to main menu in todo_app/cli/main.py to gracefully terminate application
- [x] T038 [P] Add unit tests for Task model in tests/unit/test_task.py
- [x] T039 [P] Add unit tests for TaskService in tests/unit/test_task_service.py
- [x] T040 Add integration tests for CLI functionality in tests/integration/test_cli.py
- [x] T041 Update README.md with usage instructions for all features
- [x] T042 Run quickstart.md validation to ensure all functionality works as expected

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4 → P5)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 5 (P5)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Models before services
- Services before CLI interface
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
   - Developer E: User Story 5
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence