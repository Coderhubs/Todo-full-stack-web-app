# Data Model: Todo Full-Stack Web Application

## Entity: User
Handled by Better Auth system

**Fields:**
- id (UUID, Primary Key)
- email (String, Unique, Required, Max 255 chars)
- name (String, Optional, Max 255 chars)
- image (String, Optional, URL format)
- email_verified (DateTime, Optional)
- created_at (DateTime, Required, Default: now)
- updated_at (DateTime, Required, Default: now)

**Constraints:**
- Email must be unique across all users
- Email must follow standard email format
- Created_at is set on creation only
- Updated_at is updated on any modification

## Entity: Task

**Fields:**
- id (Integer, Primary Key, Auto-increment)
- user_id (UUID, Foreign Key to users.id, Required)
- title (String, Required, Max 255 chars)
- description (Text, Optional, Max 1000 chars)
- completed (Boolean, Required, Default: false)
- created_at (DateTime, Required, Default: now)
- updated_at (DateTime, Required, Default: now)

**Relationships:**
- One User to Many Tasks (one-to-many)
- user_id references users.id with cascade delete

**Validation Rules:**
- Title must be 1-255 characters
- Description can be empty but limited to 1000 characters if present
- Completed defaults to false when creating new tasks
- Both created_at and updated_at are managed by the database

**State Transitions:**
- Task starts as "incomplete" (completed = false)
- Task moves to "complete" (completed = true) when marked as done
- Task can transition back to "incomplete" (completed = false)

## Indexes

**Users table:**
- Primary key: id
- Unique index: email

**Tasks table:**
- Primary key: id
- Foreign key index: user_id (for efficient user filtering)
- Status index: completed (for filtering completed/incomplete tasks)

## Sample Data

**Example User:**
```
{
  "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "email": "user@example.com",
  "name": "John Doe",
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```

**Example Task:**
```
{
  "id": 1,
  "user_id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "title": "Complete project proposal",
  "description": "Finish writing and review the quarterly project proposal document",
  "completed": false,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```

## Database Schema (SQL)

```sql
-- Users table (managed by Better Auth)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    image TEXT,
    email_verified TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_completed ON tasks(completed);
```