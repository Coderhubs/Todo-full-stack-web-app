# API Contracts: Todo Full-Stack Web Application

## Authentication Endpoints

### POST /api/auth/signup
**Description**: Create a new user account
**Authentication**: None required
**Rate Limiting**: 5 requests per minute per IP

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Responses:**
- 201 Created: Account created successfully
```json
{
  "success": true,
  "user": {
    "id": "uuid-string",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```
- 400 Bad Request: Invalid input
- 409 Conflict: Email already exists

### POST /api/auth/signin
**Description**: Authenticate user and return session
**Authentication**: None required
**Rate Limiting**: 10 requests per minute per IP

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Responses:**
- 200 OK: Authentication successful
```json
{
  "success": true,
  "user": {
    "id": "uuid-string",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```
- 400 Bad Request: Invalid input
- 401 Unauthorized: Invalid credentials

## Task Management Endpoints

### GET /api/tasks
**Description**: Retrieve all tasks for the authenticated user
**Authentication**: JWT Bearer token required
**Authorization**: User can only access their own tasks

**Query Parameters:**
- `status` (optional): Filter by completion status ("completed", "incomplete", "all")
- `limit` (optional): Number of tasks to return (default: 50, max: 100)
- `offset` (optional): Number of tasks to skip (for pagination)

**Responses:**
- 200 OK: Tasks retrieved successfully
```json
{
  "tasks": [
    {
      "id": 1,
      "user_id": "uuid-string",
      "title": "Sample task",
      "description": "Task description (optional)",
      "completed": false,
      "created_at": "2026-01-15T10:00:00Z",
      "updated_at": "2026-01-15T10:00:00Z"
    }
  ],
  "total_count": 1,
  "has_more": false
}
```
- 401 Unauthorized: Invalid or missing JWT token

### POST /api/tasks
**Description**: Create a new task for the authenticated user
**Authentication**: JWT Bearer token required

**Request Body:**
```json
{
  "title": "New task title",
  "description": "Task description (optional)",
  "completed": false
}
```

**Responses:**
- 201 Created: Task created successfully
```json
{
  "id": 1,
  "user_id": "uuid-string",
  "title": "New task title",
  "description": "Task description (optional)",
  "completed": false,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T10:00:00Z"
}
```
- 400 Bad Request: Invalid input
- 401 Unauthorized: Invalid or missing JWT token

### GET /api/tasks/{id}
**Description**: Retrieve a specific task by ID
**Authentication**: JWT Bearer token required
**Authorization**: User can only access their own tasks

**Path Parameters:**
- `id`: Task ID (integer)

**Responses:**
- 200 OK: Task retrieved successfully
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
- 401 Unauthorized: Invalid or missing JWT token
- 404 Not Found: Task does not exist or belongs to another user

### PUT /api/tasks/{id}
**Description**: Update an existing task
**Authentication**: JWT Bearer token required
**Authorization**: User can only update their own tasks

**Path Parameters:**
- `id`: Task ID (integer)

**Request Body:**
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true
}
```

**Responses:**
- 200 OK: Task updated successfully
```json
{
  "id": 1,
  "user_id": "uuid-string",
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T11:00:00Z"
}
```
- 400 Bad Request: Invalid input
- 401 Unauthorized: Invalid or missing JWT token
- 404 Not Found: Task does not exist or belongs to another user

### DELETE /api/tasks/{id}
**Description**: Delete a task
**Authentication**: JWT Bearer token required
**Authorization**: User can only delete their own tasks

**Path Parameters:**
- `id`: Task ID (integer)

**Responses:**
- 204 No Content: Task deleted successfully
- 401 Unauthorized: Invalid or missing JWT token
- 404 Not Found: Task does not exist or belongs to another user

### PATCH /api/tasks/{id}/complete
**Description**: Toggle task completion status
**Authentication**: JWT Bearer token required
**Authorization**: User can only modify their own tasks

**Path Parameters:**
- `id`: Task ID (integer)

**Request Body:**
```json
{
  "completed": true
}
```

**Responses:**
- 200 OK: Task completion status updated
```json
{
  "id": 1,
  "user_id": "uuid-string",
  "title": "Sample task",
  "description": "Task description (optional)",
  "completed": true,
  "created_at": "2026-01-15T10:00:00Z",
  "updated_at": "2026-01-15T11:00:00Z"
}
```
- 400 Bad Request: Invalid input
- 401 Unauthorized: Invalid or missing JWT token
- 404 Not Found: Task does not exist or belongs to another user

## Error Response Format

All error responses follow this format:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": "Additional error details (optional)"
  }
}
```

## Common Headers
- Content-Type: application/json
- Authorization: Bearer {jwt_token} (for authenticated endpoints)