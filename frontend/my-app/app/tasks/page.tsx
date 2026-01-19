'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '../../types/task';
import ProtectedRoute from '../../components/ProtectedRoute';
import TaskList from '../../components/TaskList';
import AddTaskForm from '../../components/AddTaskForm';
import ProductivityStats from '../../components/ProductivityStats';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';
import { useGamificationStore } from '../../stores/gamificationStore';
import { useRouter } from 'next/navigation';
import api from '../../lib/api';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const { user } = useAuth();
  const { theme } = useTheme();
  const { addPoints, awardBadge } = useGamificationStore();
  const router = useRouter();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await api.taskApi.getAll();
      setTasks(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData: any) => {
    try {
      await api.taskApi.create({
        ...taskData,
        category: taskData.category || 'General'
      });
      setShowAddForm(false);
      await fetchTasks(); // Refresh tasks after successful addition

      // Add points for adding a task
      addPoints(5);
    } catch (err: any) {
      setError(err.message || 'An error occurred while adding the task');
    }
  };

  const handleToggleCompletion = async (task: Task) => {
    try {
      const updatedTask = await api.taskApi.toggleComplete(task.id, !task.completed);

      // Update the task in the local state
      setTasks(prevTasks =>
        prevTasks.map(t =>
          t.id === task.id ? { ...t, completed: !t.completed, category: t.category } : t
        )
      );

      // Add points when completing a task
      if (!task.completed) {
        addPoints(10);

        // Check for completion milestones
        const completedTasks = tasks.filter(t => t.completed).length + 1;
        if (completedTasks === 1) {
          awardBadge('first_task');
        } else if (completedTasks >= 5) {
          awardBadge('task_slayer');
        }
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while updating the task');
    }
  };

  const handleEditTask = async (updatedTask: Task) => {
    try {
      await api.taskApi.update(updatedTask.id, {
        ...updatedTask,
        category: updatedTask.category || 'General'
      });
      await fetchTasks(); // Refresh the task list to ensure consistency
    } catch (err: any) {
      setError(err.message || 'An error occurred while updating the task');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.taskApi.delete(taskId);
        await fetchTasks(); // Refresh the task list to ensure consistency
      } catch (err: any) {
        setError(err.message || 'An error occurred while deleting the task');
      }
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                My Super Tasks! 🚀
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2 text-lg">
                Accomplish amazing things one task at a time! ✨
              </p>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center px-5 py-3 border border-transparent text-base font-medium rounded-xl shadow-lg text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all transform"
            >
              <svg className="-ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add New Mission
            </motion.button>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-2xl bg-amber-50 dark:bg-amber-900/20 p-5 border-2 border-amber-200 dark:border-amber-700 shadow-md"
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

          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8"
              >
                <div className="bg-gradient-to-br from-white to-purple-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-xl border border-purple-100 dark:border-slate-700 p-7">
                  <div className="flex justify-between items-center mb-6 pb-4 border-b border-purple-100 dark:border-slate-700">
                    <h2 className="text-xl font-bold text-purple-700 dark:text-purple-300 flex items-center">
                      <span className="mr-2">🌟</span> Create New Adventure
                    </h2>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      aria-label="Close"
                    >
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <AddTaskForm
                    onSubmit={handleAddTask}
                    onCancel={() => setShowAddForm(false)}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-xl border border-blue-100 dark:border-slate-700 p-7 mb-8"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-blue-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-blue-700 dark:text-blue-300 mb-3 sm:mb-0 flex items-center">
                <span className="mr-2">📋</span> Your Amazing Missions
              </h2>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-base font-bold bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 dark:from-blue-900/30 dark:to-purple-900/30 dark:text-blue-400 shadow-md">
                  {tasks.length} {tasks.length === 1 ? 'mission' : 'missions'} 🎯
                </span>
                <span className="inline-flex items-center px-4 py-2 rounded-full text-base font-bold bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 dark:from-emerald-900/30 dark:to-green-900/30 dark:text-emerald-400 shadow-md">
                  {tasks.filter(t => t.completed).length} completed ✅
                </span>
                <span className="inline-flex items-center px-4 py-2 rounded-full text-base font-bold bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 dark:from-amber-900/30 dark:to-orange-900/30 dark:text-amber-400 shadow-md">
                  {tasks.filter(t => !t.completed).length} pending ⏳
                </span>
              </div>
            </div>

            <TaskList
              tasks={tasks}
              loading={loading}
              onToggleCompletion={handleToggleCompletion}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <span className="mr-2">📊</span> Your Productivity Stats
            </h2>
            <ProductivityStats />
          </motion.div>

          {/* Motivational footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center py-6 text-slate-600 dark:text-slate-400"
          >
            <p className="text-lg">Every task completed brings you closer to your goals! 🌟 Keep going!</p>
          </motion.div>
        </div>
      </div>

      {/* Floating Action Button for adding tasks */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg flex items-center justify-center text-white z-50 hover:shadow-xl transition-shadow"
        aria-label="Add new task"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </motion.button>
    </ProtectedRoute>
  );
}