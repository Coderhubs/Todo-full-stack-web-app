'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProtectedRoute from '../../components/ProtectedRoute';
import { useAuth } from '../../hooks/useAuth';
import Link from 'next/link';
import { useTheme } from '../../contexts/ThemeContext';
import DashboardLayout from '../../components/DashboardLayout';

// Define types
interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  category: string;
  dueDate: string;
  createdAt: string;
}

// Stats data
const statsData = [
  { title: 'Total Tasks', value: '24', icon: '📋', color: 'from-indigo-500 to-purple-500' },
  { title: 'Completed', value: '18', icon: '✅', color: 'from-emerald-500 to-teal-500' },
  { title: 'In Progress', value: '4', icon: '⚡', color: 'from-amber-500 to-orange-500' },
  { title: 'Overdue', value: '2', icon: '⚠️', color: 'from-rose-500 to-pink-500' },
];

// Mock tasks data
const initialTasks: Task[] = [
  { id: 1, title: 'Complete project proposal', description: 'Finalize the Q3 marketing strategy document', completed: true, category: 'Work', dueDate: '2026-01-15', createdAt: '2026-01-10' },
  { id: 2, title: 'Team meeting preparation', description: 'Prepare slides and agenda for weekly sync', completed: false, category: 'Work', dueDate: '2026-01-17', createdAt: '2026-01-12' },
  { id: 3, title: 'Grocery shopping', description: 'Buy groceries for the week', completed: false, category: 'Personal', dueDate: '2026-01-18', createdAt: '2026-01-13' },
  { id: 4, title: 'Morning workout', description: 'Complete 30-minute cardio session', completed: true, category: 'Health', dueDate: '2026-01-16', createdAt: '2026-01-11' },
  { id: 5, title: 'Read 30 pages', description: 'Continue reading the new book', completed: false, category: 'Personal', dueDate: '2026-01-20', createdAt: '2026-01-14' },
];

// Categories data
const categoriesData = [
  { name: 'Work', count: 8, percentage: 40, color: 'bg-indigo-500' },
  { name: 'Personal', count: 6, percentage: 30, color: 'bg-emerald-500' },
  { name: 'Health', count: 4, percentage: 20, color: 'bg-amber-500' },
  { name: 'Learning', count: 2, percentage: 10, color: 'bg-rose-500' },
];

// Weekly progress data
const weeklyProgressData = [
  { day: 'Mon', value: 70 },
  { day: 'Tue', value: 85 },
  { day: 'Wed', value: 60 },
  { day: 'Thu', value: 90 },
  { day: 'Fri', value: 75 },
  { day: 'Sat', value: 50 },
  { day: 'Sun', value: 80 },
];

const DashboardPage = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState({ title: '', description: '', category: 'Work', dueDate: '' });
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [quote, setQuote] = useState('');

  // Inspirational quotes
  const quotes = [
    "The way to get started is to quit talking and begin doing. - Walt Disney",
    "Don't let yesterday take up too much of today. - Will Rogers",
    "You learn more from failure than from success. - Unknown",
    "It's not whether you get knocked down, it's whether you get up. - Vince Lombardi",
    "If you are working on something that you really care about, you don't have to be pushed. The vision pulls you. - Steve Jobs"
  ];

  useEffect(() => {
    // Set random quote on component mount
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }, []);

  // Calculate completion percentage
  const completedTasks = tasks.filter(task => task.completed).length;
  const completionPercentage = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const handleAddTask = () => {
    if (newTask.title.trim() === '') return;

    const task: Task = {
      id: tasks.length + 1,
      title: newTask.title,
      description: newTask.description,
      completed: false,
      category: newTask.category,
      dueDate: newTask.dueDate || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTasks([...tasks, task]);
    setNewTask({ title: '', description: '', category: 'Work', dueDate: '' });
  };

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      category: task.category,
      dueDate: task.dueDate
    });
  };

  const handleUpdateTask = () => {
    if (!editingTask || newTask.title.trim() === '') return;

    setTasks(tasks.map(task =>
      task.id === editingTask.id
        ? { ...task, title: newTask.title, description: newTask.description, category: newTask.category, dueDate: newTask.dueDate }
        : task
    ));

    setEditingTask(null);
    setNewTask({ title: '', description: '', category: 'Work', dueDate: '' });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Work': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300';
      case 'Personal': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300';
      case 'Health': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300';
      case 'Learning': return 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-800 dark:text-white">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-xl`}>
                    {stat.icon}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Daily Inspiration Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-300/30 dark:border-amber-700/30 rounded-2xl shadow-lg p-6 mb-8 backdrop-blur-sm"
          >
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <span className="text-xl text-white">💡</span>
                </div>
              </div>
              <div className="ml-4 flex-1">
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">Daily Inspiration</h2>
                <p className="text-slate-700 dark:text-slate-300 font-medium italic">"{quote}"</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Progress Charts */}
            <div className="space-y-8">
              {/* Circular Progress Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="mr-2">📊</span> Overall Progress
                </h3>
                <div className="flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="8"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * completionPercentage) / 100}
                        transform="rotate(-90 50 50)"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-slate-800 dark:text-white">{completionPercentage}%</span>
                      <span className="text-sm text-slate-600 dark:text-slate-400">Complete</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Weekly Progress Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="mr-2">📈</span> Weekly Progress
                </h3>
                <div className="h-64 flex items-end space-x-2">
                  {weeklyProgressData.map((day, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg transition-all duration-500"
                        style={{ height: `${day.value}%` }}
                      ></div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Task Management */}
            <div className="space-y-8">
              {/* Task Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="mr-2">{editingTask ? '✏️' : '➕'}</span> {editingTask ? 'Edit Task' : 'Add New Task'}
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Task Title</label>
                    <input
                      type="text"
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Enter task title..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                    <textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Enter task description..."
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                      <select
                        value={newTask.category}
                        onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      >
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Health">Health</option>
                        <option value="Learning">Learning</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Due Date</label>
                      <input
                        type="date"
                        value={newTask.dueDate}
                        onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={editingTask ? handleUpdateTask : handleAddTask}
                    className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-lg shadow-md transition-all"
                  >
                    {editingTask ? 'Update Task' : 'Add Task'}
                  </button>

                  {editingTask && (
                    <button
                      onClick={() => {
                        setEditingTask(null);
                        setNewTask({ title: '', description: '', category: 'Work', dueDate: '' });
                      }}
                      className="w-full py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium rounded-lg shadow-sm transition-all"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </motion.div>

              {/* Task List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="mr-2">✅</span> Task List
                </h3>

                <div className="space-y-4">
                  {tasks.length === 0 ? (
                    <p className="text-slate-600 dark:text-slate-400 text-center py-8">No tasks yet. Add a new task to get started!</p>
                  ) : (
                    tasks.map((task) => (
                      <div
                        key={task.id}
                        className={`p-4 rounded-xl border ${
                          task.completed
                            ? 'bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-emerald-200 dark:border-emerald-700/50'
                            : 'bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 border-slate-200 dark:border-slate-600'
                        }`}
                      >
                        <div className="flex items-start">
                          <button
                            onClick={() => handleToggleTask(task.id)}
                            className={`flex items-center justify-center w-6 h-6 rounded-full mr-3 mt-1 flex-shrink-0 ${
                              task.completed
                                ? 'bg-gradient-to-br from-emerald-500 to-green-500'
                                : 'border-2 border-slate-400 dark:border-slate-500'
                            }`}
                          >
                            {task.completed && (
                              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </button>

                          <div className="flex-1">
                            <div className="flex justify-between">
                              <h4 className={`font-medium ${
                                task.completed
                                  ? 'text-slate-500 dark:text-slate-400 line-through'
                                  : 'text-slate-800 dark:text-slate-200'
                              }`}>
                                {task.title}
                              </h4>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleEditTask(task)}
                                  className="p-1.5 rounded text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                  aria-label="Edit task"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => handleDeleteTask(task.id)}
                                  className="p-1.5 rounded text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                  aria-label="Delete task"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            </div>

                            {task.description && (
                              <p className={`text-sm mt-1 ${
                                task.completed
                                  ? 'text-slate-400 dark:text-slate-500 line-through'
                                  : 'text-slate-600 dark:text-slate-400'
                              }`}>
                                {task.description}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-2 mt-3">
                              <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(task.category)}`}>
                                {task.category}
                              </span>
                              <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                                Due: {new Date(task.dueDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Task Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 mt-8"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
              <span className="mr-2">📊</span> Task Distribution by Category
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="h-64 flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    {/* Pie chart segments */}
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {/* Work segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeDasharray="263.89378290154264"
                        strokeDashoffset="0"
                        transform="rotate(-90 50 50)"
                      />
                      {/* Personal segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeDasharray="263.89378290154264"
                        strokeDashoffset="-105.55751316061706"
                        transform="rotate(-90 50 50)"
                      />
                      {/* Health segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeDasharray="263.89378290154264"
                        strokeDashoffset="-158.33626974092558"
                        transform="rotate(-90 50 50)"
                      />
                      {/* Learning segment */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#ec4899"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeDasharray="263.89378290154264"
                        strokeDashoffset="-211.1150263212341"
                        transform="rotate(-90 50 50)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-bold text-slate-800 dark:text-white">{completionPercentage}%</span>
                      <span className="text-xs text-slate-600 dark:text-slate-400">Avg</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="space-y-4">
                  {categoriesData.map((category, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-24 text-sm text-slate-600 dark:text-slate-400">{category.name}</div>
                      <div className="flex-1 ml-2">
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                          <div
                            className={`${category.color} h-2.5 rounded-full`}
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="w-10 text-right text-sm text-slate-600 dark:text-slate-400">{category.count}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        
    </DashboardLayout>
  </ProtectedRoute>
);
};

export default DashboardPage;