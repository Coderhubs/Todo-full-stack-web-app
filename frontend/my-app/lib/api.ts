import { Task } from '../types/task';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

interface ApiResponse<T> {
  data: T;
  error?: string;
}

class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

// Utility function to get JWT token from storage
const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token');
  }
  return null;
};

// Utility function to make authenticated API requests
const makeRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = getToken();

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      // Handle authentication errors specifically
      if (response.status === 401 || response.status === 403) {
        throw new ApiError('Authentication required. Please sign in to continue.', response.status);
      }

      throw new ApiError(errorData.detail || `Request failed with status: ${response.status}`, response.status);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    } else if (error instanceof TypeError && error.message.includes('fetch')) {
      // More specific network error handling
      if (error.message.includes('Failed to fetch')) {
        throw new ApiError('Unable to connect to the server. Please make sure the backend is running and try again.', 0);
      }
      throw new ApiError('Network error: Please check your internet connection and try again', 0);
    }
    throw new ApiError('An unexpected error occurred. Please try again later.', 500);
  }
};

// Task API methods
export const taskApi = {
  // Get all tasks for the current user
  getAll: (): Promise<Task[]> => makeRequest<Task[]>('/tasks/'),

  // Get a specific task by ID
  getById: (id: number): Promise<Task> => makeRequest<Task>(`/tasks/${id}`),

  // Create a new task
  create: (taskData: Partial<Task>): Promise<Task> =>
    makeRequest<Task>('/tasks/', {
      method: 'POST',
      body: JSON.stringify(taskData),
    }),

  // Update a task
  update: (id: number, taskData: Partial<Task>): Promise<Task> =>
    makeRequest<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    }),

  // Delete a task
  delete: (id: number): Promise<void> =>
    makeRequest<void>(`/tasks/${id}`, {
      method: 'DELETE',
    }),

  // Toggle task completion
  toggleComplete: (id: number, completed: boolean): Promise<Task> =>
    makeRequest<Task>(`/tasks/${id}/complete`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    }),
};

// Health check for the API
export const healthCheck = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
};

export default {
  taskApi,
  healthCheck,
};