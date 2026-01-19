# Implementation Plan for Phase II: Todo Full-Stack Web Application

## Technical Context

### Tech Stack
- **Frontend**: Next.js 16+ with App Router
- **Backend**: FastAPI
- **ORM**: SQLModel
- **Database**: Neon PostgreSQL (serverless)
- **Authentication**: Better Auth with JWT tokens
- **Architecture**: Monorepo with `/frontend` and `/backend` directories

### Architecture Overview
- Monorepo: `/frontend` (Next.js), `/backend` (FastAPI), shared `/specs`.
- Data Flow: Frontend → API calls with JWT → Backend verifies token → SQLModel queries Neon DB → Response filtered by user.
- Database Schema: Task model with id (PK), user_id (FK), title, description, completed (bool), created_at.

## Constitution Check
Based on the constitution for Phase II, this plan:
- ✅ Follows spec-driven integrity (starting from spec.md)
- ✅ Prioritizes user-centric design (responsive UI with task management)
- ✅ Enforces security-first approach (JWT-based auth for all API calls)
- ✅ Uses efficient ORM (SQLModel) and serverless DB (Neon PostgreSQL)
- ✅ Follows clean code practices with monorepo structure
- ✅ Designs for reusability (API endpoints reusable for future phases)

## Gates
- [x] All functional requirements from spec are addressed
- [x] Tech stack matches constraints defined in constitution
- [x] Security requirements met (JWT authentication, user isolation)
- [x] Performance requirements considered (SQLModel, Neon DB)

## Phase 0: Outline & Research

### Unknowns Identified
1. How to properly configure Better Auth with Next.js App Router
2. How to implement JWT middleware in FastAPI with SQLModel
3. Best practices for connecting Next.js to FastAPI backend
4. Proper way to structure monorepo for Next.js and FastAPI

### Research Outcomes
1. **Better Auth Configuration**: Better Auth provides Next.js middleware and client-side hooks for seamless integration with App Router.
2. **FastAPI JWT Middleware**: Use python-jose library with FastAPI dependencies to create authentication middleware.
3. **Monorepo Structure**: Use separate package.json files and proxy configuration to serve both frontend and backend.
4. **Database Connection**: Neon provides PostgreSQL connection strings compatible with SQLModel.

## Phase 1: Design & Contracts

### Data Model (data-model.md)

#### Users Table (handled by Better Auth)
- id (UUID, Primary Key)
- email (String, Unique, Required)
- name (String)
- created_at (DateTime)
- updated_at (DateTime)

#### Tasks Table
- id (Integer, Primary Key, Auto-increment)
- user_id (UUID, Foreign Key to users.id, Required)
- title (String, Required, Max 255 chars)
- description (Text, Optional)
- completed (Boolean, Default False)
- created_at (DateTime, Default now)
- updated_at (DateTime, Default now)

### API Contracts (contracts/rest-endpoints.md)

| Method | Endpoint                    | Description                  | Auth Required |
|--------|-----------------------------|------------------------------|---------------|
| POST   | /api/auth/signup            | Create new user account      | No            |
| POST   | /api/auth/signin            | Authenticate user            | No            |
| GET    | /api/tasks                  | List user's tasks            | Yes           |
| POST   | /api/tasks                  | Create new task              | Yes           |
| GET    | /api/tasks/{id}             | Get task details             | Yes           |
| PUT    | /api/tasks/{id}             | Update task                  | Yes           |
| DELETE | /api/tasks/{id}             | Delete task                  | Yes           |
| PATCH  | /api/tasks/{id}/complete    | Toggle task completion       | Yes           |

### Request/Response Examples

#### Create Task
Request:
```json
{
  "title": "Sample task",
  "description": "Task description (optional)",
  "completed": false
}
```

Response (201 Created):
```json
{
  "id": 1,
  "user_id": "uuid-string",
  "title": "Sample task",
  "description": "Task description (optional)",
  "completed": false,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```

#### List Tasks
Response (200 OK):
```json
[
  {
    "id": 1,
    "user_id": "uuid-string",
    "title": "Sample task",
    "description": "Task description (optional)",
    "completed": false,
    "created_at": "2026-01-15T10:00:00Z",
    "updated_at": "2026-01-15T10:00:00Z"
  }
]
```

## Quickstart Guide (quickstart.md)

### Prerequisites
- Node.js 18+
- Python 3.9+
- Neon PostgreSQL account

### Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   cd frontend && npm install
   cd ../backend && pip install -r requirements.txt
   ```
3. Set environment variables:
   ```bash
   # In backend/.env
   DATABASE_URL="your_neon_db_connection_string"
   SECRET_KEY="your_secret_key"

   # In frontend/.env
   NEXT_PUBLIC_API_BASE_URL="http://localhost:8000"
   ```
4. Run the development servers:
   ```bash
   # Terminal 1
   cd backend && uvicorn main:app --reload

   # Terminal 2
   cd frontend && npm run dev
   ```

## Re-evaluation Post-Design

### Constitution Compliance Check
- ✅ All design decisions align with the constitution
- ✅ Data isolation properly implemented via user_id foreign keys
- ✅ JWT authentication applied to all protected endpoints
- ✅ Tech stack matches constitutional requirements