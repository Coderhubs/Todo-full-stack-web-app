---
title: Todo API Backend
emoji: 🚀
colorFrom: purple
colorTo: yellow
sdk: docker
runtime: huggingface
---

# Todo API Backend

This is a FastAPI-based Todo application backend that provides REST APIs for managing todos, authentication, and statistics.

## Features

- FastAPI-based REST API
- SQLite database (can be configured for PostgreSQL)
- JWT-based authentication
- Google OAuth integration
- Task management with categories and completion tracking
- Statistics and analytics

## Endpoints

- `GET /` - Health check
- `GET /health` - Health check
- `/api/v1/users/` - User management
- `/api/v1/tasks/` - Task management
- `/api/v1/stats/` - Statistics

## Environment Variables

You can configure the following environment variables:

- `DATABASE_URL`: Database connection string (defaults to SQLite)
- `SECRET_KEY`: Secret key for JWT signing
- `ALGORITHM`: Algorithm for JWT (defaults to HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiration time
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret

## Local Development

1. Install dependencies: `pip install -r requirements.txt`
2. Run the server: `uvicorn main:app --reload`
3. Visit `http://localhost:8000`

## Deployment

This backend is designed to run on Hugging Face Spaces with Docker runtime.