'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskCard from './TaskCard';
import { Task } from '../types/task';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';

interface TaskListProps {
  tasks: Task[];
  loading?: boolean;
  onToggleCompletion: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
}

export default function TaskList({
  tasks,
  loading = false,
  onToggleCompletion,
  onEdit,
  onDelete
}: TaskListProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All'); // Filter by category

  // Get unique categories from tasks
  const categories = ['All', ...Array.from(new Set(tasks.map(task => task.category)))];

  // Filter tasks based on selected category
  const filteredTasks = selectedCategory === 'All'
    ? tasks
    : tasks.filter(task => task.category === selectedCategory);

  const onDragEnd = (result: DropResult) => {
    setDraggedTaskId(null);

    // In a real app, this would reorder the tasks on the server
    // For now, we'll just log the reordering
    if (!result.destination) return; // dropped outside the list

    console.log(`Reordered task from ${result.source.index} to ${result.destination.index}`);
  };

  const onDragStart = (result: any) => {
    setDraggedTaskId(result.draggableId);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
          />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="inline-flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-6">
          <svg className="h-12 w-12 text-slate-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
          {tasks.length === 0
            ? 'No tasks yet'
            : `No ${selectedCategory.toLowerCase()} tasks`}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          {tasks.length === 0
            ? 'Get started by creating your first task. Click the "Add Task" button to begin organizing your work.'
            : `There are no tasks in the ${selectedCategory} category. Try selecting a different category or create a new task.`}
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Category filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <DragDropContext onDragEnd={onDragEnd} onDragStart={onDragStart}>
        <Droppable droppableId="tasks" isDropDisabled={false}>
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              <div className="space-y-3">
                <AnimatePresence>
                  {filteredTasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <TaskCard
                            task={task}
                            onToggleCompletion={onToggleCompletion}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            isDragging={snapshot.isDragging}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                </AnimatePresence>
              </div>
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}