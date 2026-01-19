'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Tasks', href: '/tasks', icon: '✅' },
    { name: 'Calendar', href: '/calendar', icon: '📅' },
    { name: 'Statistics', href: '/statistics', icon: '📈' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
  ];

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 bg-gradient-to-b from-indigo-700 to-purple-800 dark:from-slate-700 dark:to-slate-800 text-white dark:text-slate-100 shadow-2xl min-h-screen flex flex-col border-r border-slate-200 dark:border-slate-700"
    >
      {/* Logo */}
      <div className="p-6 border-b border-indigo-600">
        <h1 className="text-2xl font-bold flex items-center">
          <span className="mr-2">🚀</span> Super Tasks
        </h1>
        <p className="text-indigo-200 text-sm mt-1">Productivity Made Fun</p>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-indigo-600">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
            <span className="font-bold">{user?.name?.charAt(0) || user?.email?.charAt(0)}</span>
          </div>
          <div>
            <p className="font-semibold truncate max-w-[140px]">{user?.name || user?.email}</p>
            <p className="text-indigo-200 text-xs">Member</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        <ul>
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={item.href}>
                <motion.div
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                  className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? 'bg-white/20 border-l-4 border-amber-400 text-amber-200'
                      : 'hover:bg-white/10 text-white'
                  }`}
                >
                  <span className="mr-3 text-lg">{item.icon}</span>
                  <span>{item.name}</span>
                </motion.div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Theme Toggle */}
      <div className="p-4 border-t border-indigo-600">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-4 py-2 bg-indigo-800/50 hover:bg-indigo-800 rounded-lg transition-colors"
        >
          <span>Theme</span>
          <span className="text-xl">{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>
      </div>

      {/* Logout */}
      <div className="p-4">
        <button
          onClick={() => signOut()}
          className="w-full flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 rounded-lg shadow-md transition-all text-white font-medium"
        >
          <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Log out
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;