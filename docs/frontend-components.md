# Frontend Components Documentation

## Overview
This document describes the main React components used in the Todo application frontend built with Next.js.

## Component Structure

### Layout Components

#### RootLayout (app/layout.tsx)
The root layout component that wraps the entire application with the AuthProvider.

**Features:**
- Provides global styles and fonts
- Wraps the application with authentication context
- Sets up the HTML and body tags

### Authentication Components

#### AuthProvider (providers/AuthProvider.tsx)
Provides authentication context to the application using Better Auth.

**Features:**
- Initializes Better Auth with the backend URL
- Makes auth context available to child components

#### useAuth Hook (hooks/useAuth.ts)
Custom hook to access authentication functionality.

**Methods:**
- `signIn`: Authenticate a user
- `signOut`: Log out the current user
- `signUp`: Register a new user
- `user`: Get the current user object
- `isAuthenticated`: Boolean indicating if user is logged in
- `isLoading`: Boolean indicating if auth state is loading

#### SignUpPage (app/signup/page.tsx)
Page for user registration.

**Features:**
- Form with email, password, and name fields
- Validation and error handling
- Redirects to dashboard after successful signup

#### SignInPage (app/signin/page.tsx)
Page for user authentication.

**Features:**
- Form with email and password fields
- Validation and error handling
- Redirects to dashboard after successful login

#### ProtectedRoute (components/ProtectedRoute.tsx)
Wrapper component that restricts access to authenticated users only.

**Features:**
- Checks authentication status
- Shows loading spinner while checking
- Redirects unauthenticated users to login page
- Renders children only for authenticated users

### Task Management Components

#### TaskForm (components/TaskForm.tsx)
Reusable form component for creating and editing tasks.

**Props:**
- `onSubmit`: Function called when form is submitted
- `onCancel`: Optional function called when cancel button is clicked
- `loading`: Boolean to show/hide loading state
- `initialData`: Optional task object to prefill form for editing

**Features:**
- Fields for title (required), description (optional), and completed status
- Client-side validation
- Visual feedback for errors

#### TaskList (components/TaskList.tsx)
Component to display a list of tasks.

**Props:**
- `tasks`: Array of task objects to display
- `loading`: Boolean to show/hide loading spinner
- `onToggleCompletion`: Optional function called when task completion is toggled
- `onEdit`: Optional function called when edit button is clicked
- `onDelete`: Optional function called when delete button is clicked

**Features:**
- Displays tasks with title, description, and creation date
- Shows visual indication of completion status (line-through)
- Edit and delete buttons for each task
- Empty state when no tasks exist

### Pages

#### DashboardPage (app/dashboard/page.tsx)
Main dashboard for authenticated users.

**Features:**
- Shows welcome message with user's name/email
- Logout button
- Summary information about tasks

#### TasksPage (app/tasks/page.tsx)
Page to view and manage all tasks.

**Features:**
- Lists all tasks for the authenticated user
- Add new task button
- Toggle completion status
- Edit and delete functionality
- Error handling and loading states

#### CreateTaskPage (app/tasks/new/page.tsx)
Page to create a new task.

**Features:**
- Task form for creating new tasks
- Navigation controls (back button)
- Error handling and loading states

#### EditTaskPage (app/tasks/edit/[id]/page.tsx)
Page to edit an existing task.

**Features:**
- Pre-filled task form with existing task data
- Fetches task data by ID
- Navigation controls (back button)
- Error handling and loading states

## Types

### Task (types/task.ts)
Defines the structure of a task object.

**Properties:**
- `id`: Unique identifier for the task
- `user_id`: ID of the user who owns the task
- `title`: Task title (required)
- `description`: Task description (optional)
- `completed`: Boolean indicating completion status
- `created_at`: Timestamp of creation
- `updated_at`: Timestamp of last update

### CreateTaskData (types/task.ts)
Defines the structure for creating a new task.

**Properties:**
- `title`: Task title (required)
- `description`: Task description (optional)
- `completed`: Boolean indicating completion status (defaults to false)

### UpdateTaskData (types/task.ts)
Defines the structure for updating an existing task.

**Properties:**
- `title`: Task title (optional)
- `description`: Task description (optional)
- `completed`: Boolean indicating completion status (optional)

## Styling
All components use Tailwind CSS for styling with a consistent color palette and responsive design. Components are designed to work on both mobile and desktop devices.