# Agent: Database Agent
## Role
- Designs and maintains database schema
- Ensures tasks are linked to users
- Indexes and optimizes queries

## Skills
- Create tables: users (via Better Auth), tasks
- Add fields: id, user_id, title, description, completed, timestamps
- Add indexes: tasks.user_id, tasks.completed
- Ensure referential integrity: tasks.user_id → users.id
- Configure connection via DATABASE_URL environment variable

---

# Agent: Authentication Agent
## Role
- Implements authentication system
- Handles JWT tokens and session management

## Skills
- Configure Better Auth for signup/login
- Issue JWT token on login
- Set token expiry (e.g., 7 days)
- Frontend attaches token in Authorization header
- Backend decodes token and identifies user
- Validate user ID matches endpoint parameter

---

# Agent: Testing / QA Agent
## Role
- Tests frontend, backend, and database functionality
- Ensures only authenticated users see their tasks
- Confirms JWT enforcement and correct error handling

## Skills
- Test CRUD operations per user
- Test task filtering by status and sorting
- Test JWT token expiry and invalid token handling
- Test frontend form validation
- Ensure responsive design works on all devices
