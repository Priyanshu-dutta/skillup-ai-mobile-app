// data/achievements.js
// Definition of all gamification achievements.
// Each achievement has an id, title, description, icon (name from lucide-react-native), category, and requirement description.

export const achievementList = [
  // Learning achievements
  {
    id: 'first_lesson',
    title: 'First Lesson',
    description: 'Complete your first lesson.',
    icon: 'BookOpen',
    category: 'Learning',
  },
  {
    id: 'ten_lessons',
    title: 'Knowledge Seeker',
    description: 'Complete 10 lessons.',
    icon: 'Book',
    category: 'Learning',
  },
  {
    id: 'twenty_five_lessons',
    title: 'Dedicated Learner',
    description: 'Complete 25 lessons.',
    icon: 'BookCheck',
    category: 'Learning',
  },
  {
    id: 'fifty_lessons',
    title: 'Learning Master',
    description: 'Complete 50 lessons.',
    icon: 'Award',
    category: 'Learning',
  },
  // Assessment achievements
  {
    id: 'first_assessment',
    title: 'First Assessment',
    description: 'Complete your first assessment.',
    icon: 'ClipboardCheck',
    category: 'Assessment',
  },
  {
    id: 'assessment_80_plus',
    title: 'Sharp Mind',
    description: 'Score 80%+ in an assessment.',
    icon: 'Target',
    category: 'Assessment',
  },
  {
    id: 'perfect_score',
    title: 'Perfect Score',
    description: 'Score 100% in an assessment.',
    icon: 'Star',
    category: 'Assessment',
  },
  {
    id: 'ten_assessments',
    title: 'Assessment Pro',
    description: 'Complete 10 assessments.',
    icon: 'Trophy',
    category: 'Assessment',
  },
  // Streak achievements
  {
    id: 'streak_3',
    title: '3‑Day Streak',
    description: 'Maintain a 3‑day learning streak.',
    icon: 'Flame',
    category: 'Streak',
  },
  {
    id: 'streak_7',
    title: '7‑Day Streak',
    description: 'Maintain a 7‑day learning streak.',
    icon: 'Fire',
    category: 'Streak',
  },
  {
    id: 'streak_30',
    title: '30‑Day Streak',
    description: 'Maintain a 30‑day learning streak.',
    icon: 'Sun',
    category: 'Streak',
  },
  // Learning path achievements
  {
    id: 'path_starter',
    title: 'Path Starter',
    description: 'Start your first learning path.',
    icon: 'MapPin',
    category: 'Path',
  },
  {
    id: 'path_finisher',
    title: 'Path Finisher',
    description: 'Complete your first learning path.',
    icon: 'CheckCircle',
    category: 'Path',
  },
  {
    id: 'multiple_paths',
    title: 'Multiple Paths',
    description: 'Complete 3 learning paths.',
    icon: 'Layers',
    category: 'Path',
  },
];
