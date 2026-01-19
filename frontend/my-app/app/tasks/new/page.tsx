'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import ProtectedRoute from '../../../components/ProtectedRoute';
import TaskForm from '../../../components/TaskForm';
import { CreateTaskData, UpdateTaskData } from '../../../types/task';
import api from '../../../lib/api';

export default function CreateTaskPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (taskData: CreateTaskData | UpdateTaskData) => {
    setLoading(true);
    setError('');

    // Validate that required fields for CreateTaskData are present
    if (!taskData.title || typeof taskData.title !== 'string') {
      setError('Title is required');
      setLoading(false);
      return;
    }

    try {
      // Use the API library to create the task
      await api.taskApi.create({
        title: taskData.title,
        description: taskData.description || '',
        completed: taskData.completed || false,
        category: taskData.category || 'General'
      });

      // Redirect to the tasks list after successful creation
      router.push('/tasks');
      router.refresh(); // Refresh to update any cached data
    } catch (err: any) {
      setError(err.message || 'An error occurred while creating the task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-white to-purple-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-xl border border-purple-100 dark:border-slate-700 p-7"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">Create New Task</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Add a new mission to your adventure!</p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 p-5 border-2 border-amber-200 dark:border-amber-700 shadow-md"
              >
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
              </motion.div>
            )}

            <TaskForm
              onSubmit={handleSubmit}
              loading={loading}
              onCancel={() => router.back()}
            />
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
}