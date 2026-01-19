import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Tasks related
      tasks: {
        myTasks: 'My Tasks',
        manageTasks: 'Manage your tasks and boost productivity',
        addTask: 'Add Task',
        addNewTask: 'Add New Task',
        yourTasks: 'Your Tasks',
      },
      // Stats related
      stats: {
        weeklyOverview: 'Weekly Task Overview',
        pointsOverview: 'Points Earned',
        productivityStats: 'Productivity Stats',
      },
      // Charts related
      charts: {
        productivityTitle: 'Weekly Productivity',
        pointsTitle: 'Points Earned Over Time',
      },
      // Error related
      error: {
        oops: 'Oops!',
      },
      // Dashboard related
      dashboard: {
        welcome: 'Welcome, {{name}}!',
        makeToday: 'Let\'s make today productive',
        dailyInspiration: 'Daily Inspiration',
        points: 'Points',
        streak: 'Streak',
        badges: 'Badges',
        todayProgress: 'Today\'s Progress',
        viewTasks: 'View Tasks',
        seeAllTasks: 'See all your tasks',
        addNewTask: 'Add New Task',
        createNewTask: 'Create a new task',
      },
      // Common
      common: {
        logout: 'Logout',
      }
    }
  },
  ur: {
    translation: {
      // Tasks related
      tasks: {
        myTasks: 'میرے کام',
        manageTasks: 'اپنے کاموں کا نظم کریں اور پیداواریت بڑھائیں',
        addTask: 'کام شامل کریں',
        addNewTask: 'نیا کام شامل کریں',
        yourTasks: 'آپ کے کام',
      },
      // Stats related
      stats: {
        weeklyOverview: 'ہفتہ وار کام کا جائزہ',
        pointsOverview: 'کمائے ہوئے اعداد',
        productivityStats: 'پیداواریت کے اعداد و شمار',
      },
      // Charts related
      charts: {
        productivityTitle: 'ہفتہ وار پیداواریت',
        pointsTitle: 'وقت کے ساتھ کمائے ہوئے اعداد',
      },
      // Error related
      error: {
        oops: 'افوہ!',
      },
      // Dashboard related
      dashboard: {
        welcome: 'خوش آمدید، {{name}}!',
        makeToday: 'آج کو بھی پیداواری بنائیں',
        dailyInspiration: 'روزانہ کی متاثرہ',
        points: 'اعداد',
        streak: 'سلسلہ',
        badges: 'علامتیں',
        todayProgress: 'آج کی پیشرفت',
        viewTasks: 'کام دیکھیں',
        seeAllTasks: 'اپنے تمام کام دیکھیں',
        addNewTask: 'نیا کام شامل کریں',
        createNewTask: 'ایک نیا کام تخلیق کریں',
      },
      // Common
      common: {
        logout: 'لاگ آوٹ',
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en', // fallback language
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
    debug: process.env.NODE_ENV === 'development',
  });

export default i18n;