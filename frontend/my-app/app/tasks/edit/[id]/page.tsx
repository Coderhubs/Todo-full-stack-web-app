'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '../../../../components/ProtectedRoute';
import TaskForm from '../../../../components/TaskForm';
import { Task, UpdateTaskData } from '../../../../types/task';
import api from '../../../../lib/api';

export default function EditTaskPage() {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const params = useParams();
  const router = useRouter();
  const taskId = params.id ? parseInt(Array.isArray(params.id) ? params.id[0] : params.id) : NaN;

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    if (isNaN(taskId)) {
      setError('Invalid task ID');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const data = await api.taskApi.getById(taskId);
      setTask(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching the task');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (taskData: UpdateTaskData) => {
    try {
      setLoading(true);
      setError('');

      await api.taskApi.update(taskId, {
        ...taskData,
        category: taskData.category || 'General'
      });

      // Redirect back to the tasks list after successful update
      router.push('/tasks');
      router.refresh(); // Refresh to update any cached data
    } catch (err: any) {
      setError(err.message || 'An error occurred while updating the task');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !task) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                Edit Task
              </h1>
            </div>

            <div className="flex justify-center items-center py-12">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Loading task...</p>
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
              Edit Task
            </h1>
          </div>

          {error && (
            <div className="mb-6 rounded-2xl bg-amber-50 dark:bg-amber-900/20 p-5 border-2 border-amber-200 dark:border-amber-700 shadow-md">
              <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <div className="w-8 h-8 rounded-full bg-amber-200 dark:bg-amber-800 flex items-center justify-center">
                    <svg className="h-4 w-4 text-amber-600 dark:text-amber-300" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-bold text-amber-800 dark:text-amber-200">Heads up! 😊</h3>
                  <div className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-xl border border-blue-100 dark:border-slate-700 p-7">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-blue-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-700 dark:text-blue-300 mb-3 sm:mb-0 flex items-center">
                <span className="mr-2">📝</span> Update Your Mission
              </h2>
            </div>

            {task ? (
              <TaskForm
                onSubmit={handleSubmit}
                initialData={task}
                loading={loading}
                onCancel={() => router.back()}
              />
            ) : (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-6">
                  <svg className="h-12 w-12 text-slate-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">Task not found</h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  The task you're looking for doesn't exist or may have been deleted. Please check the URL or go back to the tasks list.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}