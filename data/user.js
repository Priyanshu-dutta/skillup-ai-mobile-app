// SkillUp AI - User Mock Data

export const userData = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: null, // Using initials-based avatar
  initials: 'AJ',
  skillLevel: 'Intermediate',
  overallScore: 72,
  totalAssessments: 8,
  skillsExplored: 12,
  learningStreak: 5,
  averageScore: 78,
  joinedDate: '2026-09-15',
  
  // Current learning
  currentCourse: {
    id: 'js-fundamentals',
    title: 'JavaScript Fundamentals',
    progress: 65,
    totalLessons: 20,
    completedLessons: 13,
    category: 'Programming',
  },

  // Skills being learned
  skills: [
    { id: '1', name: 'JavaScript', level: 75, category: 'Programming' },
    { id: '2', name: 'React', level: 60, category: 'Web Development' },
    { id: '3', name: 'Python', level: 45, category: 'Programming' },
    { id: '4', name: 'Communication', level: 80, category: 'Soft Skills' },
    { id: '5', name: 'Problem Solving', level: 70, category: 'Aptitude' },
    { id: '6', name: 'Data Analysis', level: 35, category: 'Data Science' },
  ],

  // Achievements
  achievements: [
    {
      id: '1',
      title: 'First Assessment',
      description: 'Completed your first skill assessment',
      icon: 'award',
      earned: true,
      date: '2026-09-20',
    },
    {
      id: '2',
      title: 'Streak Starter',
      description: 'Maintained a 3-day learning streak',
      icon: 'flame',
      earned: true,
      date: '2026-10-05',
    },
    {
      id: '3',
      title: 'Skill Explorer',
      description: 'Explored 10 different skill categories',
      icon: 'compass',
      earned: true,
      date: '2026-10-18',
    },
    {
      id: '4',
      title: 'High Scorer',
      description: 'Scored above 90% in an assessment',
      icon: 'trophy',
      earned: false,
      date: null,
    },
    {
      id: '5',
      title: 'Week Warrior',
      description: 'Maintained a 7-day learning streak',
      icon: 'shield',
      earned: false,
      date: null,
    },
  ],

  // Notification settings
  settings: {
    pushNotifications: true,
    emailNotifications: false,
    dailyReminders: true,
    weeklyReport: true,
  },
};
