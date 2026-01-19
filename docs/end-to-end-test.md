# End-to-End Testing Guide

This document outlines the end-to-end testing procedures for the Todo application.

## Test Scenario: User Registration and Task Management

### Prerequisites
- Backend server running on `http://localhost:8000`
- Frontend running on `http://localhost:3000`
- Clean database state (no existing users with test email)

### Test Steps

1. **User Registration**
   - Navigate to `http://localhost:3000/signup`
   - Fill in the form with:
     - Name: "Test User"
     - Email: "testuser@example.com"
     - Password: "SecurePassword123"
   - Click "Sign up" button
   - Verify redirect to dashboard
   - Verify success message or welcome text

2. **Task Creation**
   - Navigate to `http://localhost:3000/tasks/new`
   - Fill in the form with:
     - Title: "Test Task"
     - Description: "This is a test task"
     - Completed: unchecked
   - Click "Create Task" button
   - Verify redirect to tasks list
   - Verify task appears in the list with correct details

3. **Task Viewing**
   - Navigate to `http://localhost:3000/tasks`
   - Verify the task created in step 2 appears in the list
   - Verify task details are correct (title, description, completion status)

4. **Task Update**
   - Click "Edit" button next to the test task
   - Change the title to "Updated Test Task"
   - Change the description to "This is an updated test task"
   - Click "Update Task" button
   - Verify redirect to tasks list
   - Verify task details have been updated

5. **Task Completion Toggle**
   - On the tasks list page, click the checkbox next to the test task
   - Verify the task appearance changes (line-through for completed tasks)
   - Verify the completion status is saved by refreshing the page

6. **Task Deletion**
   - Click "Delete" button next to the test task
   - Confirm deletion in the confirmation dialog
   - Verify task is removed from the list

7. **User Isolation Verification**
   - Register a second user with different email (e.g., "testuser2@example.com")
   - Create a task for the second user
   - Log back in as the first user
   - Verify that the second user's task is not visible in the first user's task list

8. **Logout**
   - Click "Logout" button on the dashboard
   - Verify redirect to login page
   - Attempt to access `http://localhost:3000/tasks`
   - Verify redirect to login page

### Expected Results
- All navigation steps work correctly
- All CRUD operations (Create, Read, Update, Delete) work as expected
- Authentication protects all user-specific pages
- User data is properly isolated between different users
- Task completion status is accurately tracked and displayed

### Additional Test Cases
- Attempt to access protected pages without authentication
- Test form validation with invalid inputs
- Test behavior with empty task list
- Verify proper error messages are displayed for failed operations
- Test concurrent access by multiple users