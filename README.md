# Todo Full-Stack Web Application

A fun, gamified todo application with multi-user support and engaging UI.

## 🚀 Features

- **Multi-user Support**: Secure authentication with JWT
- **Gamification**: Points, streaks, badges, and progress tracking
- **Engaging UI**: Bright colors, animations, and fun interactions
- **Responsive Design**: Works on all devices
- **Dark/Light Mode**: User preference support
- **Task Management**: Create, read, update, and delete tasks
- **Task Completion**: Mark tasks as complete/incomplete
- **User Isolation**: Each user sees only their own tasks

## 🛠 Tech Stack

- **Frontend**: Next.js 16+, TypeScript, Tailwind CSS
- **Backend**: FastAPI, SQLModel
- **Database**: PostgreSQL (Neon)
- **Authentication**: Better Auth with JWT
- **Animations**: Framer Motion
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+
- Python 3.8+
- PostgreSQL (or Neon for cloud)

## 🔧 Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Set up environment variables in `.env`:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/todo_db
SECRET_KEY=your-super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

4. Start the backend server:
```bash
uvicorn main:app --reload --port 8000
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend/my-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables in `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000/auth
```

4. Start the development server:
```bash
npm run dev
```

## 🌐 Environment Variables

### For Local Development:

**Backend (.env):**
```
DATABASE_URL=postgresql://username:password@localhost:5432/todo_db
SECRET_KEY=your-super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**Frontend (.env.local):**
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000/auth
```

### For Vercel Deployment:

Add these as environment variables in your Vercel project settings:
- `NEXT_PUBLIC_API_BASE_URL`: Your deployed backend URL
- `NEXT_PUBLIC_BETTER_AUTH_URL`: Your deployed auth URL

## 🚀 Deployment to Vercel

1. Make sure your backend is deployed and accessible
2. Push your code to a GitHub repository
3. Connect your repository to Vercel
4. Add the required environment variables in Vercel dashboard
5. Deploy!

## 🧪 Testing Locally

1. Ensure backend is running on `http://localhost:8000`
2. Ensure frontend is running on `http://localhost:3000`
3. Visit `http://localhost:3000`
4. Register a new account or sign in
5. Test all functionality:
   - Adding tasks
   - Completing tasks
   - Editing tasks
   - Deleting tasks
   - Checking gamification elements
   - Switching themes

## 🎮 Gamification Elements

- **Points**: Earn points for completing tasks
- **Streaks**: Maintain consecutive days of activity
- **Badges**: Unlock achievement badges
- **Progress Tracking**: Visual progress indicators
- **Confetti**: Celebrate task completion
- **Motivational Quotes**: Daily inspirational messages

## 🏗 Project Structure

```
frontend/
├── my-app/
│   ├── app/
│   │   ├── dashboard/        # Dashboard page
│   │   ├── tasks/           # Tasks management page
│   │   ├── signin/          # Sign in page
│   │   ├── signup/          # Sign up page
│   │   └── page.tsx         # Main redirect page
│   ├── components/          # Reusable components
│   ├── lib/                 # Utilities (API, auth)
│   ├── hooks/               # Custom React hooks
│   ├── contexts/            # React context providers
│   ├── stores/              # Zustand stores
│   └── types/               # TypeScript type definitions
```

## 🔒 Authentication Flow

1. User registers/signs in via authentication pages
2. JWT token is received and stored in localStorage
3. Token is attached to all API requests in Authorization header
4. Token is validated on each request by the backend
5. Token expiration is checked client-side

## 🛡 Security Measures

- JWT-based authentication
- Secure token storage
- Input validation
- SQL injection prevention via SQLModel
- CORS configuration
- Rate limiting (can be implemented)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.# Todo-web-app
