'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '../types/task';
import TaskForm from './TaskForm';
import { useGamificationStore } from '../stores/gamificationStore';
import confetti from 'canvas-confetti';

interface TaskCardProps {
  task: Task;
  onToggleCompletion: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
  isDragging?: boolean;
}

export default function TaskCard({
  task,
  onToggleCompletion,
  onEdit,
  onDelete,
  isDragging = false
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiButtonRef = useRef<HTMLButtonElement>(null);
  const { addPoints, awardBadge } = useGamificationStore();

  const handleCompletionToggle = () => {
    onToggleCompletion(task);

    // Add points when completing a task
    if (!task.completed) {
      addPoints(10);

      // Award "first_task" badge if it's the first task
      // In a real app, you'd check if this is the first task completed
      awardBadge('first_task');

      // Award "task_slayer" badge if they've completed 5 tasks
      // This would be handled in a real app by checking total completed tasks
      awardBadge('task_slayer');

      // Trigger confetti effect
      if (emojiButtonRef.current) {
        const rect = emojiButtonRef.current.getBoundingClientRect();
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { x: rect.x / window.innerWidth, y: rect.y / window.innerHeight },
          zIndex: 10000,
        });
      }
    }
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSave = (updatedTask: any) => {
    // This would normally call an API to update the task
    // For now, we'll just close the editor
    setIsEditing(false);
    onEdit({...task, ...updatedTask});
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        rounded-2xl p-6 mb-4 shadow-xl border
        ${task.completed
          ? 'bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-300/50 dark:border-emerald-700/50 backdrop-blur-sm'
          : 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-300/50 dark:border-indigo-700/50 backdrop-blur-sm'}
        ${isDragging ? 'ring-4 ring-primary-500 scale-[1.02] shadow-2xl z-10' : ''}
        transition-all duration-300 hover:shadow-2xl hover:-translate-y-1
      `}
    >
      {isEditing ? (
        <TaskForm
          onSubmit={handleSave}
          onCancel={handleCancel}
          initialData={task}
        />
      ) : (
        <div className="flex items-start">
          {/* Checkbox with animation */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleCompletionToggle}
            className={`flex items-center justify-center w-10 h-10 rounded-xl mr-4 mt-0.5 flex-shrink-0
              ${task.completed
                ? 'bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30'
                : 'bg-gradient-to-br from-indigo-400 to-purple-500 shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30'}
            `}
            aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
          >
            {task.completed && (
              <motion.svg
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </motion.svg>
            )}
          </motion.button>

          {/* Task content */}
          <div className="flex-grow min-w-0">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3
                  className={`text-xl font-bold ${
                    task.completed
                      ? 'line-through text-slate-500 dark:text-slate-400'
                      : 'text-slate-800 dark:text-white bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent'
                  }`}
                >
                  {task.title}
                </h3>

                {task.description && (
                  <p className={`mt-2 text-base text-slate-600 dark:text-slate-300 ${
                    task.completed ? 'line-through' : ''
                  }`}>
                    {task.description}
                  </p>
                )}
              </div>

              {/* Status indicator */}
              <div className="flex flex-col items-end space-y-2">
                <div className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-primary-500/10 to-primary-600/10 text-primary-700 dark:text-primary-300 border border-primary-300/30 dark:border-primary-700/30 shadow-sm">
                  <span className="mr-1.5">🏷️</span> {task.category}
                </div>

                {task.completed ? (
                  <motion.span
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 text-emerald-700 dark:text-emerald-300 border border-emerald-300/30 dark:border-emerald-700/30 shadow-sm"
                  >
                    <span className="mr-1.5">✅</span> Completed
                  </motion.span>
                ) : (
                  <motion.span
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-amber-500/10 to-amber-600/10 text-amber-700 dark:text-amber-300 border border-amber-300/30 dark:border-amber-700/30 shadow-sm"
                  >
                    <span className="mr-1.5">⏳</span> Pending
                  </motion.span>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
                {task.completed && (
                  <>
                    <svg className="ml-3 mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Completed: {new Date(task.updated_at).toLocaleDateString()}</span>
                  </>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex space-x-2 ml-2 flex-shrink-0">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleEditClick}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 text-primary-600 dark:text-primary-300 hover:from-primary-200 hover:to-primary-300 dark:hover:from-primary-800 dark:hover:to-primary-700 shadow-md hover:shadow-lg transition-all"
                  aria-label="Edit task"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleDelete}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-rose-100 to-rose-200 dark:from-rose-900/30 dark:to-rose-800/30 text-rose-600 dark:text-rose-300 hover:from-rose-200 hover:to-rose-300 dark:hover:from-rose-800 dark:hover:to-rose-700 shadow-md hover:shadow-lg transition-all"
                  aria-label="Delete task"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}