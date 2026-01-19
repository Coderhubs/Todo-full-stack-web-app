import { create } from 'zustand';

// Define badge types
type BadgeType =
  | 'first_task'
  | 'task_slayer'
  | 'streak_master'
  | 'early_bird'
  | 'night_owl'
  | 'productivity_pro';

interface Badge {
  type: BadgeType;
  name: string;
  description: string;
  earned: boolean;
  earnedAt?: Date;
}

interface GamificationState {
  points: number;
  badges: Badge[];
  streak: number;
  addPoints: (points: number) => void;
  awardBadge: (badgeType: BadgeType) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  initializeBadges: () => void;
}

// Initial badges definition
const initialBadges: Badge[] = [
  {
    type: 'first_task',
    name: 'First Task',
    description: 'Complete your first task',
    earned: false
  },
  {
    type: 'task_slayer',
    name: 'Task Slayer',
    description: 'Complete 5 tasks in a row',
    earned: false
  },
  {
    type: 'streak_master',
    name: 'Streak Master',
    description: 'Maintain a 7-day streak',
    earned: false
  },
  {
    type: 'early_bird',
    name: 'Early Bird',
    description: 'Complete a task before 6 AM',
    earned: false
  },
  {
    type: 'night_owl',
    name: 'Night Owl',
    description: 'Complete a task after 10 PM',
    earned: false
  },
  {
    type: 'productivity_pro',
    name: 'Productivity Pro',
    description: 'Earn 100 points',
    earned: false
  }
];

export const useGamificationStore = create<GamificationState>((set, get) => ({
  points: 0,
  badges: [...initialBadges],
  streak: 0,

  addPoints: (points) => set((state) => ({ points: state.points + points })),

  awardBadge: (badgeType) => {
    set((state) => {
      const updatedBadges = state.badges.map(badge =>
        badge.type === badgeType && !badge.earned
          ? { ...badge, earned: true, earnedAt: new Date() }
          : badge
      );

      return { badges: updatedBadges };
    });

    // Check for achievement-based badges
    const currentState = get();
    if (badgeType === 'task_slayer' && !currentState.badges.some(b => b.type === 'task_slayer' && b.earned)) {
      // Additional logic can be added here
    }
  },

  incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),

  resetStreak: () => set({ streak: 0 }),

  initializeBadges: () => set({ badges: [...initialBadges] })
}));