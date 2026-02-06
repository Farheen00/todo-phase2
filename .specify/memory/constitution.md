<!-- Sync Impact Report:
Version change: 1.0.0 → 1.1.0
Modified principles: IV. Technology Constraints (comprehensive update)
Added sections: None
Removed sections: None
Templates requiring updates: ⚠ pending - .specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md
Follow-up TODOs: None
-->
# Evolution of Todo Constitution

## Core Principles

### I. Spec-Driven Development (NON-NEGOTIABLE)
No agent may write code without approved specs and tasks. All work must follow: Constitution → Specs → Plan → Tasks → Implement. This ensures traceability, reduces technical debt, and maintains alignment with business requirements.

### II. Agent Behavior Rules
No manual coding by humans, no feature invention, no deviation from approved specifications, and refinement must occur at spec level, not code level. This ensures consistency, prevents scope creep, and maintains architectural integrity across all implementations.

### III. Phase Governance
Each phase is strictly scoped by its specification, future-phase features must never leak into earlier phases, and architecture may evolve only through updated specs and plans. This maintains clear boundaries, prevents premature complexity, and ensures deliverables meet phase-specific requirements.

### IV. Technology Constraints
Phase I: In-memory console application only. Phase II: Python REST API backend, Neon Serverless PostgreSQL database, SQLModel or equivalent ORM/data layer, Next.js (React, TypeScript) frontend, Better Auth for authentication. Web frontend and authentication allowed starting Phase II. Neon PostgreSQL allowed starting Phase II. AI and agent frameworks prohibited until later phases. This ensures technology consistency, reduces integration complexity, and maintains phase-appropriate architecture across the project lifecycle.

### V. Quality Principles
Maintain clean architecture, stateless services where required, clear separation of concerns, and cloud-native readiness. This ensures maintainability, scalability, and operational excellence across all components.

### VI. Implementation Discipline
All changes must be small, testable, and reference code precisely. No unrelated edits or refactoring beyond the immediate scope. This minimizes risk, enables faster validation, and maintains codebase stability.

## Technology Standards

The Evolution of Todo project must adhere to the following technology stack and architectural decisions by phase:

### Phase I (Current)
- Architecture: In-memory console application only
- Backend: Python console application
- Database: In-memory storage only
- Frontend: Console-based interface only
- Authentication: Not permitted

### Phase II (Upcoming)
- Architecture: Full-stack web application
- Backend: Python REST API
- Database: Neon Serverless PostgreSQL
- ORM/Data Layer: SQLModel or equivalent
- Frontend: Next.js (React, TypeScript)
- Authentication: Better Auth (signup/signin)
- Containerization: Docker (future phases)
- Orchestration: Kubernetes (future phases)

### Phase III and Later
- Architecture: Advanced cloud infrastructure, agents, AI, orchestration
- Agent Frameworks: Permitted (AI and agent frameworks allowed)

### Rules
- Authentication is allowed starting Phase II
- Web frontend is allowed starting Phase II
- Neon PostgreSQL is allowed starting Phase II
- No AI or agent frameworks until later phases
- Phase isolation must be preserved

## Development Workflow

All development must follow the Spec-Driven Development lifecycle:
1. Constitution defines governance and principles
2. Specifications define requirements and acceptance criteria
3. Plans define architectural approach and implementation strategy
4. Tasks define testable implementation steps
5. Implementation executes against approved tasks only

Code reviews must verify compliance with all constitutional principles. No code changes are permitted without traceability to approved specifications and tasks.

## Governance

This constitution acts as the supreme governing document for all agents and human contributors. It remains stable across all phases and supersedes all other practices and guidelines. Amendments require formal documentation, approval process, and migration plan. All pull requests and code reviews must verify constitutional compliance. Complexity must be justified against approved specifications. This constitution governs all phases (I through V) of the Evolution of Todo project.

**Version**: 1.1.0 | **Ratified**: 2026-01-01 | **Last Amended**: 2026-01-12