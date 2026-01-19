# API Documentation for Todo Application

## Base URL
All API endpoints are prefixed with `/api` from the main application URL.

## Authentication
Most endpoints require authentication via JWT token. Include the token in the Authorization header:
```
Authorization: Bearer {jwt_token}
```

## Endpoints

### Authentication

#### POST /api/auth/register
Register a new user account.

**Request Body:**
```
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe" (optional)
}
```

**Response:**
```
{
  "id": "user-id",
  "email": "user@example.com",
  "name": "John Doe",
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```

#### POST /api/auth/login
Authenticate a user and return JWT token.

**Request Body:**
```
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```
{
  "access_token": "jwt-token-string",
  "token_type": "bearer",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe",
    "created_at": "2026-01-15T10:00:00Z",
    "updated_at": "2026-01-15T10:00:00Z"
  }
}
```

#### GET /api/auth/me
Get current user information (requires authentication).

**Response:**
```
{
  "id": "user-id",
  "email": "user@example.com",
  "name": "John Doe",
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```

### Tasks

#### GET /api/tasks/
Get all tasks for the authenticated user.

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response:**
```
[
  {
    "id": 1,
    "user_id": "user-id",
    "title": "Sample task",
    "description": "Task description",
    "completed": false,
    "created_at": "2026-01-15T10:00:00Z",
    "updated_at": "2026-01-15T10:00:00Z"
  }
]
```

#### POST /api/tasks/
Create a new task for the authenticated user.

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Request Body:**
```
{
  "title": "New task title",
  "description": "Task description (optional)",
  "completed": false
}
```

**Response:**
```
{
  "id": 2,
  "user_id": "user-id",
  "title": "New task title",
  "description": "Task description (optional)",
  "completed": false,
  "created_at": "2026-01-15T11:00:00Z",
  "updated_at": "2026-01-15T11:00:00Z"
}
```

#### GET /api/tasks/{id}
Get a specific task by ID (must belong to authenticated user).

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response:**
```
{
  "id": 1,
  "user_id": "user-id",
  "title": "Sample task",
  "description": "Task description",
  "completed": false,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```

#### PUT /api/tasks/{id}
Update a specific task by ID (must belong to authenticated user).

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Request Body:**
```
{
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true
}
```

**Response:**
```
{
  "id": 1,
  "user_id": "user-id",
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T12:00:00Z"
}
```

#### DELETE /api/tasks/{id}
Delete a specific task by ID (must belong to authenticated user).

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response:**
```
{
  "message": "Task deleted successfully"
}
```

#### PATCH /api/tasks/{id}/complete
Toggle the completion status of a task (must belong to authenticated user).

**Headers:**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Request Body:**
```
{
  "completed": true
}
```

**Response:**
```
{
  "id": 1,
  "user_id": "user-id",
  "title": "Sample task",
  "description": "Task description",
  "completed": true,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T12:00:00Z"
}
```

## Error Responses
All error responses follow this format:
```
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message"
  }
}
```