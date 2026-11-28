// SkillUp AI - Activities and Progress Mock Data

export const recentActivities = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    type: 'assessment',
    score: 85,
    totalScore: 100,
    date: '2026-11-28',
    category: 'Programming',
    icon: 'file-code',
    color: '#8B5CF6',
  },
  {
    id: '2',
    title: 'React Components',
    type: 'assessment',
    score: 72,
    totalScore: 100,
    date: '2026-11-27',
    category: 'Web Development',
    icon: 'atom',
    color: '#22D3EE',
  },
  {
    id: '3',
    title: 'Communication Skills',
    type: 'assessment',
    score: 90,
    totalScore: 100,
    date: '2026-11-26',
    category: 'Communication',
    icon: 'mic',
    color: '#EC4899',
  },
  {
    id: '4',
    title: 'Python Data Types',
    type: 'assessment',
    score: 68,
    totalScore: 100,
    date: '2026-11-25',
    category: 'Programming',
    icon: 'terminal',
    color: '#22C55E',
  },
  {
    id: '5',
    title: 'Logical Reasoning',
    type: 'assessment',
    score: 78,
    totalScore: 100,
    date: '2026-11-24',
    category: 'Aptitude',
    icon: 'lightbulb',
    color: '#F59E0B',
  },
];

// Weekly progress data (last 7 days)
export const weeklyProgress = [
  { day: 'Mon', score: 65, assessments: 1 },
  { day: 'Tue', score: 72, assessments: 2 },
  { day: 'Wed', score: 80, assessments: 1 },
  { day: 'Thu', score: 68, assessments: 1 },
  { day: 'Fri', score: 85, assessments: 2 },
  { day: 'Sat', score: 78, assessments: 1 },
  { day: 'Sun', score: 90, assessments: 0 },
];

// Skills performance data
export const skillsPerformance = [
  { skill: 'JavaScript', score: 75, maxScore: 100, color: '#8B5CF6' },
  { skill: 'React', score: 60, maxScore: 100, color: '#22D3EE' },
  { skill: 'Python', score: 45, maxScore: 100, color: '#22C55E' },
  { skill: 'Communication', score: 80, maxScore: 100, color: '#EC4899' },
  { skill: 'Problem Solving', score: 70, maxScore: 100, color: '#F59E0B' },
  { skill: 'Data Analysis', score: 35, maxScore: 100, color: '#6366F1' },
];
