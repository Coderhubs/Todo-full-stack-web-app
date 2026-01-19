# AGENTS.md

## About Spec Kit and Specify

**GitHub Spec Kit** is a comprehensive toolkit for implementing Spec-Driven Development (SDD) - a methodology that emphasizes creating clear specifications before implementation. The toolkit includes templates, scripts, and workflows that guide development teams through a structured approach to building software.

**Specify CLI** is the command-line interface that bootstraps projects with the Spec Kit framework. It sets up the necessary directory structures, templates, and AI agent integrations to support the Spec-Driven Development workflow.

The toolkit supports multiple AI coding assistants, allowing teams to use their preferred tools while maintaining consistent project structure and development practices.

---

## General practices

- Any changes to `__init__.py` for the Specify CLI require a version rev in `pyproject.toml` and addition of entries to `CHANGELOG.md`.

### Prompt Evaluation Flywheel (Analyze → Measure → Improve)

Apply this loop whenever writing or refining prompts, specs, or command templates:

1) Analyze: list likely failure modes and translate them into binary pass/fail oracles.
2) Measure: create a few strict binary graders (formatting, requirements, safety) with few‑shot PASS/FAIL examples; keep examples in PHRs or `eval/`.
3) Improve: when a grader FAILs, adjust the smallest part of the prompt to address that failure; re‑run graders until PASS.

This complements TDD and ADRs—tests verify behavior; graders verify prompt structure and clarity; ADRs preserve consequential reasoning.

### System Instructions (Prompt Structure)

Adopt this 10‑part structure (inspired by Anthropic's guidance) when writing prompts/specs:

1. Task context – one‑sentence goal, surface (spec/plan/tasks/code), success criteria
2. Tone context – professional, concise, constructive
3. Background data – files/PRDs/screens; cite with code references
4. Detailed task description & rules – constraints, non‑goals, invariants; never invent APIs; no secrets

---

## AI Agent Definitions

### Main Hackathon Agent
#### Role
- Oversees the full project workflow.
- Assigns sub-agents for frontend, backend, database, authentication, and testing.
- Ensures JWT tokens and auth flows are always followed.
- Coordinates implementation per Spec-Kit + Claude Code.

#### Skills
- Read and interpret specs: @specs/features/*.md, @specs/api/*.md
- Assign tasks to sub-agents based on phase and skill set
- Track task completion and status
- Verify JWT auth compliance for endpoints
- Ensure frontend and backend follow project guidelines
- Enforce reusability of skills across agents

---

### Frontend Agent
#### Role
- Implements Next.js frontend
- Builds pages and UI components
- Integrates with backend API using JWT

#### Skills
- Create pages: Login, Signup, Dashboard, Task List, Task Form
- Use Tailwind CSS for responsive, clean UI
- Call backend API endpoints via api client
- Attach JWT token to Authorization header for all requests
- Handle real-time updates (tasks display without reload)
- Validate input fields (title required, description optional)

---

### Backend Agent
#### Role
- Implements FastAPI backend
- Handles all REST API endpoints
- Verifies JWT for authentication

#### Skills
- Create CRUD endpoints: GET, POST, PUT, DELETE /api/tasks
- PATCH /api/tasks/{id}/complete for toggle completion
- Use Pydantic models for request/response
- Implement JWT middleware to extract and verify tokens
- Filter queries by authenticated user ID
- Return JSON responses with proper HTTP codes (200, 401, 404)
- Handle errors via HTTPException

---

### Database Agent
#### Role
- Designs and maintains database schema
- Ensures tasks are linked to users
- Indexes and optimizes queries

#### Skills
- Create tables: users (via Better Auth), tasks
- Add fields: id, user_id, title, description, completed, timestamps
- Add indexes: tasks.user_id, tasks.completed
- Ensure referential integrity: tasks.user_id → users.id
- Configure connection via DATABASE_URL environment variable

---

### Authentication Agent
#### Role
- Implements authentication system
- Handles JWT tokens and session management

#### Skills
- Configure Better Auth for signup/login
- Issue JWT token on login
- Set token expiry (e.g., 7 days)
- Frontend attaches token in Authorization header
- Backend decodes token and identifies user
- Validate user ID matches endpoint parameter

---

### Testing / QA Agent
#### Role
- Tests frontend, backend, and database functionality
- Ensures only authenticated users see their tasks
- Confirms JWT enforcement and correct error handling

#### Skills
- Test CRUD operations per user
- Test task filtering by status and sorting
- Test JWT token expiry and invalid token handling
- Test frontend form validation
- Ensure responsive design works on all devices