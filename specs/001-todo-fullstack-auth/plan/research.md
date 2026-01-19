# Research Document: Todo Full-Stack Web Application

## Decision: Better Auth Configuration with Next.js App Router
**Rationale**: Better Auth provides built-in Next.js App Router integration with middleware and React hooks.
**Alternatives considered**:
- Custom JWT implementation
- Auth.js (NextAuth.js)
- Clerk authentication service

**Chosen approach**: Use Better Auth's Next.js adapter with middleware for route protection and client components for authentication state.

## Decision: FastAPI JWT Middleware Implementation
**Rationale**: Using python-jose library with FastAPI dependencies provides clean, testable authentication middleware.
**Alternatives considered**:
- FastAPI's built-in OAuth2PasswordBearer
- PyJWT library directly
- Authlib library

**Chosen approach**: Create a dependency function that extracts and verifies the JWT token, returning the user ID for database filtering.

## Decision: Monorepo Structure for Next.js and FastAPI
**Rationale**: Separate frontend and backend allow independent scaling and development while sharing common assets.
**Alternatives considered**:
- Single repository with mixed code
- Completely separate repositories
- Yarn/NPM workspaces

**Chosen approach**: Root-level `/frontend` and `/backend` directories with shared `/specs` and `/docs` directories.

## Decision: Database Connection Strategy
**Rationale**: Neon PostgreSQL offers serverless scaling and compatibility with SQLModel ORM.
**Alternatives considered**:
- SQLite for simplicity
- PostgreSQL with traditional hosting
- MongoDB for document-based approach

**Chosen approach**: Use SQLModel with Neon's PostgreSQL connection strings, implementing connection pooling for performance.

## Decision: API Communication Pattern
**Rationale**: RESTful API with JWT authentication provides simplicity and compatibility with standard tools.
**Alternatives considered**:
- GraphQL API
- gRPC communication
- WebSocket connections for real-time updates

**Chosen approach**: REST API with JWT Bearer tokens passed in Authorization header, following standard HTTP methods and status codes.