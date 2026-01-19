'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useTranslation } from 'react-i18next';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Mock data for the charts
const mockWeeklyData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Completed Tasks',
      data: [12, 19, 3, 5, 2, 3, 9],
      backgroundColor: 'rgba(16, 185, 129, 0.6)', // emerald-500
      borderColor: 'rgba(16, 185, 129, 1)', // emerald-500
      borderWidth: 1,
    },
    {
      label: 'Pending Tasks',
      data: [8, 5, 12, 10, 15, 12, 6],
      backgroundColor: 'rgba(245, 158, 11, 0.6)', // amber-500
      borderColor: 'rgba(245, 158, 11, 1)', // amber-500
      borderWidth: 1,
    },
  ],
};

const mockCategoryData = {
  labels: ['Work', 'Personal', 'Health', 'Education', 'Shopping', 'Finance'],
  datasets: [
    {
      label: 'Tasks by Category',
      data: [25, 20, 15, 12, 10, 8],
      backgroundColor: [
        'rgba(59, 130, 246, 0.6)', // blue-500
        'rgba(139, 92, 246, 0.6)', // violet-500
        'rgba(16, 185, 129, 0.6)', // emerald-500
        'rgba(245, 158, 11, 0.6)', // amber-500
        'rgba(236, 72, 153, 0.6)', // pink-500
        'rgba(168, 85, 247, 0.6)', // purple-500
      ],
      borderColor: [
        'rgba(59, 130, 246, 1)', // blue-500
        'rgba(139, 92, 246, 1)', // violet-500
        'rgba(16, 185, 129, 1)', // emerald-500
        'rgba(245, 158, 11, 1)', // amber-500
        'rgba(236, 72, 153, 1)', // pink-500
        'rgba(168, 85, 247, 1)', // purple-500
      ],
      borderWidth: 1,
    },
  ],
};

export default function ProductivityStats() {
  const [weeklyData, setWeeklyData] = useState(mockWeeklyData);
  const [categoryData, setCategoryData] = useState(mockCategoryData);
  const { t } = useTranslation();

  // In a real app, this would fetch data from an API
  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setWeeklyData(mockWeeklyData);
      setCategoryData(mockCategoryData);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const weeklyOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: t('charts.weeklyProductivity', 'Weekly Productivity'),
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const categoryOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right' as const,
      },
      title: {
        display: true,
        text: t('charts.categoryDistribution', 'Tasks by Category'),
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weekly Productivity Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">📊</span> Weekly Productivity
        </h3>
        <Bar data={weeklyData} options={weeklyOptions} />
      </motion.div>

      {/* Category Distribution Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
          <span className="mr-2">🏷️</span> Tasks by Category
        </h3>
        <Pie data={categoryData} options={categoryOptions} />
      </motion.div>
    </div>
  );
}