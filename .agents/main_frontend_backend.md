# Agent: Main Hackathon Agent
## Role
- Oversees the full project workflow.
- Assigns sub-agents for frontend, backend, database, authentication, and testing.
- Ensures JWT tokens and auth flows are always followed.
- Coordinates implementation per Spec-Kit + Claude Code.

## Skills
- Read and interpret specs: @specs/features/*.md, @specs/api/*.md
- Assign tasks to sub-agents based on phase and skill set
- Track task completion and status
- Verify JWT auth compliance for endpoints
- Ensure frontend and backend follow project guidelines
- Enforce reusability of skills across agents

---

# Agent: Frontend Agent
## Role
- Implements Next.js frontend
- Builds pages and UI components
- Integrates with backend API using JWT

## Skills
- Create pages: Login, Signup, Dashboard, Task List, Task Form
- Use Tailwind CSS for responsive, clean UI
- Call backend API endpoints via api client
- Attach JWT token to Authorization header for all requests
- Handle real-time updates (tasks display without reload)
- Validate input fields (title required, description optional)

---

# Agent: Backend Agent
## Role
- Implements FastAPI backend
- Handles all REST API endpoints
- Verifies JWT for authentication

## Skills
- Create CRUD endpoints: GET, POST, PUT, DELETE /api/tasks
- PATCH /api/tasks/{id}/complete for toggle completion
- Use Pydantic models for request/response
- Implement JWT middleware to extract and verify tokens
- Filter queries by authenticated user ID
- Return JSON responses with proper HTTP codes (200, 401, 404)
- Handle errors via HTTPException
