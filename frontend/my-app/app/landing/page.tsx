'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';

export default function LandingPage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-indigo-900 dark:via-purple-900 dark:to-blue-900">
      {/* Theme Toggle Button */}
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white/20 dark:bg-slate-800/20 backdrop-blur-sm border border-white/30 dark:border-slate-600/50 hover:bg-white/30 dark:hover:bg-slate-700/30 transition-colors"
          aria-label="Toggle theme"
        >
          <span className="text-xl">{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>
      </div>

      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            Welcome to Super Tasks! 🚀
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            The most fun and engaging way to manage your tasks! Join thousands of users who are boosting their productivity with gamified to-do lists.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            {!user ? (
              <>
                <Link
                  href="/signup"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
                >
                  Get Started - It's Free! 🎉
                </Link>

                <Link
                  href="/signin"
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg border border-purple-200 dark:border-gray-700"
                >
                  Sign In →
                </Link>
              </>
            ) : (
              <Link
                href="/dashboard"
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
              >
                Go to Dashboard →
              </Link>
            )}
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Set Goals</h3>
              <p className="text-gray-600 dark:text-gray-300">Create tasks that matter and align with your personal goals</p>
            </motion.div>

            <motion.div
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="text-4xl mb-4">🎮</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Gamify Life</h3>
              <p className="text-gray-600 dark:text-gray-300">Earn points, badges, and streaks for completing tasks</p>
            </motion.div>

            <motion.div
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Track Progress</h3>
              <p className="text-gray-600 dark:text-gray-300">Visualize your productivity and celebrate achievements</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}