# Quickstart Guide: Todo Full-Stack Web Application

## Prerequisites

- Node.js 18+ installed
- Python 3.9+ installed
- PostgreSQL client tools
- Neon PostgreSQL account (free tier available)
- Git for version control

## Setup Instructions

### 1. Clone and Initialize Repository
```bash
git clone <repository-url>
cd <repository-name>
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
pip install fastapi uvicorn sqlmodel python-jose[cryptography] psycopg2-binary python-multipart
pip install -r requirements.txt  # if requirements.txt exists
```

### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd frontend  # from project root
npm install
# or if using yarn
yarn install
```

### 4. Environment Configuration

#### Backend Environment Variables
Create a `.env` file in the `backend` directory:
```env
DATABASE_URL=postgresql://username:password@ep-xxxxxx.us-east-1.aws.neon.tech/dbname?sslmode=require
SECRET_KEY=your-super-secret-key-here-make-it-long-and-random
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

#### Frontend Environment Variables
Create a `.env.local` file in the `frontend` directory:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=http://localhost:3000
```

### 5. Database Initialization
Run the following command in the backend directory to initialize the database:
```bash
cd backend
python -c "
from sqlmodel import SQLModel, create_engine
from models import Task  # Adjust import based on your model location
import os

DATABASE_URL = os.getenv('DATABASE_URL')
engine = create_engine(DATABASE_URL)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

create_db_and_tables()
"
```

### 6. Running the Application

#### Option A: Separate Terminals (Development)
Terminal 1 - Start the backend:
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Terminal 2 - Start the frontend:
```bash
cd frontend
npm run dev
```

#### Option B: Using Concurrently
Install concurrently globally if not already installed:
```bash
npm install -g concurrently
```

Then run both servers from the project root:
```bash
concurrently "cd backend && uvicorn main:app --reload" "cd frontend && npm run dev"
```

### 7. Access the Application
- Frontend: http://localhost:3000
- Backend API docs: http://localhost:8000/docs
- Backend API redoc: http://localhost:8000/redoc

## Common Tasks

### Creating a New Task
Send a POST request to `/api/tasks` with:
```json
{
  "title": "My new task",
  "description": "Task description here",
  "completed": false
}
```

### Authenticating
1. Register a new user at `/api/auth/signup`
2. Log in at `/api/auth/signin`
3. Use the returned token in subsequent requests as `Authorization: Bearer <token>`

### Checking Current Tasks
Send a GET request to `/api/tasks` with the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Troubleshooting

### Common Issues
- **Database Connection**: Ensure your Neon PostgreSQL connection string is correct and the database is accessible
- **CORS Errors**: Make sure your backend allows requests from your frontend origin
- **JWT Expiration**: Tokens expire after 30 minutes by default; re-authenticate when needed
- **Environment Variables**: Verify all required environment variables are set correctly

### Verification Steps
1. Confirm backend server is running: `curl http://localhost:8000/health`
2. Verify database connection by checking the logs for successful connection messages
3. Test authentication by registering a new user
4. Create and retrieve a test task to confirm the full flow works