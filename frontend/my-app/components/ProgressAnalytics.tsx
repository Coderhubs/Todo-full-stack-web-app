'use client';

import { motion } from 'framer-motion';

interface AnalyticsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  color: string;
  icon: string;
}

const AnalyticsCard = ({ title, value, subtitle, trend, trendValue, color, icon }: AnalyticsCardProps) => {
  const trendColor = trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-rose-500' : 'text-slate-500';
  const trendIcon = trend === 'up' ? '↗️' : trend === 'down' ? '↘️' : '➡️';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-5 border border-slate-200 dark:border-slate-700"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-600 dark:text-slate-400 text-sm">{title}</p>
          <p className={`text-2xl font-bold ${color}`}>{value}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
        </div>
        <div className="flex flex-col items-end">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center">
            <span className="text-lg">{icon}</span>
          </div>
          <div className={`flex items-center text-xs mt-2 ${trendColor}`}>
            <span>{trendIcon}</span>
            <span className="ml-1">{trendValue}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProgressAnalytics = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-slate-700"
    >
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
        <span className="mr-2">📈</span> Progress Analytics
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <AnalyticsCard
          title="Completed Tasks"
          value="24"
          subtitle="This month"
          trend="up"
          trendValue="+12%"
          color="text-indigo-700 dark:text-indigo-300"
          icon="✅"
        />

        <AnalyticsCard
          title="Productivity Rate"
          value="87%"
          subtitle="Above average"
          trend="up"
          trendValue="+5%"
          color="text-emerald-700 dark:text-emerald-300"
          icon="⚡"
        />

        <AnalyticsCard
          title="Streak Days"
          value="7"
          subtitle="Current streak"
          trend="up"
          trendValue="+2 days"
          color="text-amber-700 dark:text-amber-300"
          icon="🔥"
        />

        <AnalyticsCard
          title="Focus Hours"
          value="24.5"
          subtitle="This week"
          trend="neutral"
          trendValue="Same"
          color="text-rose-700 dark:text-rose-300"
          icon="⏱️"
        />
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-medium text-slate-800 dark:text-slate-200">Task Completion Rate</h4>
          <span className="text-sm text-slate-600 dark:text-slate-400">78%</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full"
            style={{ width: '78%' }}
          ></div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-3">Category Breakdown</h4>
        <div className="space-y-3">
          {[
            { name: 'Work', value: 35, color: 'bg-indigo-500' },
            { name: 'Personal', value: 25, color: 'bg-emerald-500' },
            { name: 'Health', value: 15, color: 'bg-amber-500' },
            { name: 'Learning', value: 25, color: 'bg-rose-500' },
          ].map((category, index) => (
            <div key={index} className="flex items-center">
              <div className="w-24 text-sm text-slate-600 dark:text-slate-400">{category.name}</div>
              <div className="flex-1 ml-2">
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className={`${category.color} h-2 rounded-full`}
                    style={{ width: `${category.value}%` }}
                  ></div>
                </div>
              </div>
              <div className="w-10 text-right text-sm text-slate-600 dark:text-slate-400">{category.value}%</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProgressAnalytics;