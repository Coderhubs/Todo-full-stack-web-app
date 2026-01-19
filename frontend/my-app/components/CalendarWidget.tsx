'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const CalendarWidget = () => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);

  // Sample task data for calendar
  const sampleTasks = [
    { id: 1, date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1), title: 'Meeting with team', category: 'work' },
    { id: 2, date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3), title: 'Doctor appointment', category: 'personal' },
    { id: 3, date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5), title: 'Project deadline', category: 'work' },
    { id: 4, date: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1), title: 'Gym session', category: 'health' },
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = getFirstDayOfMonth(year, month);

  // Create an array of days to render
  const days = [];

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }

  // Add cells for each day of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  // Function to check if a date has tasks
  const hasTasks = (day: number) => {
    const date = new Date(year, month, day);
    return sampleTasks.some(task =>
      task.date.getDate() === date.getDate() &&
      task.date.getMonth() === date.getMonth() &&
      task.date.getFullYear() === date.getFullYear()
    );
  };

  // Function to get tasks for a specific day
  const getTasksForDay = (day: number) => {
    const date = new Date(year, month, day);
    return sampleTasks.filter(task =>
      task.date.getDate() === date.getDate() &&
      task.date.getMonth() === date.getMonth() &&
      task.date.getFullYear() === date.getFullYear()
    );
  };

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
          <span className="mr-2">📅</span> Calendar
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={prevMonth}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentDate(today)}
            className="px-3 py-2 text-sm rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-800/50 transition-colors"
          >
            Today
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-center font-bold text-slate-800 dark:text-slate-200">
          {monthNames[month]} {year}
        </h4>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekdays.map(day => (
          <div
            key={day}
            className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={index} className="h-10"></div>;
          }

          const date = new Date(year, month, day);
          const isToday = date.toDateString() === today.toDateString();
          const hasTask = hasTasks(day);

          return (
            <motion.div
              key={day}
              whileHover={{ scale: 1.05 }}
              className={`
                h-10 flex flex-col items-center justify-center rounded-lg text-sm font-medium relative
                ${isToday
                  ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
                  : hasTask
                    ? 'bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/30 text-slate-800 dark:text-slate-200'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }
              `}
            >
              {day}
              {hasTask && (
                <div className="absolute bottom-0.5 w-1.5 h-1.5 rounded-full bg-rose-500"></div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Upcoming Events */}
      <div className="mt-6">
        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-3">Upcoming Events</h4>
        <div className="space-y-2">
          {sampleTasks
            .filter(task => task.date >= today)
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(0, 3)
            .map(task => {
              const formattedDate = task.date.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
              });

              return (
                <div
                  key={task.id}
                  className="flex items-center p-3 rounded-lg bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 flex items-center justify-center mr-3">
                    <span className="text-xs font-bold text-primary-700 dark:text-primary-300">
                      {task.date.getDate()}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{task.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{formattedDate}</p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </motion.div>
  );
};

export default CalendarWidget;