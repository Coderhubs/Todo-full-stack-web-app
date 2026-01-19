export interface Task {
  id: number;
  user_id: string;
  title: string;
  description: string;
  completed: boolean;
  category: string; // Category for the task (work, personal, etc.)
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}

export interface CreateTaskData {
  title: string;
  description?: string;
  completed?: boolean;
  category?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  completed?: boolean;
  category?: string;
}