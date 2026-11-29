// utils/gamification.js
// Centralized gamification logic: XP, levels, streaks, daily goals, achievements.
// All data persisted in AsyncStorage under key 'gamificationState'.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { learningContent } from '../data/learningContent';
import { achievementList } from '../data/achievements';

const STORAGE_KEY = 'gamificationState';

// Fallback in-memory storage if AsyncStorage fails
let memoryState = null;

export const levelInfoMap = {
  1: { title: 'Beginner', minXP: 0, nextXP: 200 },
  2: { title: 'Explorer', minXP: 200, nextXP: 500 },
  3: { title: 'Learner', minXP: 500, nextXP: 900 },
  4: { title: 'Achiever', minXP: 900, nextXP: 1400 },
  5: { title: 'Skilled', minXP: 1400, nextXP: 2000 },
  6: { title: 'Expert', minXP: 2000, nextXP: 2700 },
  7: { title: 'Master', minXP: 2700, nextXP: 3500 },
  8: { title: 'Grandmaster', minXP: 3500, nextXP: 5000 },
};

export const levelThresholds = {
  1: 0,
  2: 200,
  3: 500,
  4: 900,
  5: 1400,
  6: 2000,
  7: 2700,
  8: 3500,
};

export const xpRewards = {
  lesson: 20,
  moduleBonus: 50,
  pathBonus: 200,
  assessment: 30,
  assessment80Bonus: 25,
  assessment100Bonus: 50,
  dailyGoal: 30,
  streak7Bonus: 100,
};

export const defaultState = {
  totalXP: 0,
  earnedXP: {
    lessons: {}, // { pathId: { moduleId: [lessonId] } }
    modules: {}, // { pathId: [moduleId] }
    paths: {}, // { pathId: true }
    assessments: {}, // { assessmentId: { count: 1, highestScore: 85 } }
    dailyGoal: {}, // { 'YYYY-MM-DD': true }
    streakMilestones: {}, // { '7': true }
  },
  xpBreakdown: {
    lessons: 0,
    modules: 0,
    paths: 0,
    assessments: 0,
    dailyGoals: 0,
    streaks: 0,
  },
  level: 1,
  streak: {
    current: 0,
    longest: 0,
    lastDate: null,
    history: {}, // { 'YYYY-MM-DD': countOfActivities }
  },
  dailyGoal: {
    target: 1, // 1, 2, 3 lessons or 30 minutes
    type: 'lessons', // 'lessons' or 'minutes'
    todayDate: null,
    todayProgress: 0,
    completedToday: false,
  },
  achievements: {}, // { achievementId: { unlocked: false, date: null } }
  history: [], // [{ id, type, amount, title, timestamp }]
};

export const getLevelInfo = (xp = 0) => {
  let currentLevel = 1;
  const levels = Object.keys(levelThresholds).map(Number).sort((a, b) => a - b);
  for (const lvl of levels) {
    if (xp >= levelThresholds[lvl]) {
      currentLevel = lvl;
    }
  }

  const info = levelInfoMap[currentLevel] || { title: 'Grandmaster', minXP: 3500, nextXP: 5000 };
  const minXP = info.minXP;
  const nextXP = info.nextXP;
  const xpInCurrentLevel = Math.max(0, xp - minXP);
  const xpNeededForLevel = Math.max(1, nextXP - minXP);
  const progressPercent = Math.min(100, Math.round((xpInCurrentLevel / xpNeededForLevel) * 100));

  return {
    level: currentLevel,
    title: info.title,
    currentXP: xp,
    minXP,
    nextXP,
    xpRemaining: Math.max(0, nextXP - xp),
    progressPercent,
  };
};

export const loadGamificationState = async () => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    let state = raw ? JSON.parse(raw) : null;
    if (!state) {
      state = { ...defaultState };
    } else {
      state = {
        ...defaultState,
        ...state,
        earnedXP: { ...defaultState.earnedXP, ...(state.earnedXP || {}) },
        xpBreakdown: { ...defaultState.xpBreakdown, ...(state.xpBreakdown || {}) },
        streak: { ...defaultState.streak, ...(state.streak || {}) },
        dailyGoal: { ...defaultState.dailyGoal, ...(state.dailyGoal || {}) },
        achievements: { ...defaultState.achievements, ...(state.achievements || {}) },
      };
    }

    // Ensure all achievements exist
    for (const ach of achievementList) {
      if (!state.achievements[ach.id]) {
        state.achievements[ach.id] = { unlocked: false, date: null };
      }
    }

    // Check today date for daily goal
    const today = new Date().toISOString().split('T')[0];
    if (state.dailyGoal.todayDate !== today) {
      state.dailyGoal.todayDate = today;
      state.dailyGoal.todayProgress = 0;
      state.dailyGoal.completedToday = false;
    }

    // Check streak decay if more than 1 day skipped
    checkAndDecayStreak(state, today);

    memoryState = state;
    return state;
  } catch (e) {
    console.error('Failed to load gamification state, using memory fallback', e);
    if (!memoryState) memoryState = { ...defaultState };
    return memoryState;
  }
};

export const saveGamificationState = async (state) => {
  try {
    memoryState = state;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save gamification state', e);
  }
};

const checkAndDecayStreak = (state, today) => {
  if (!state.streak.lastDate) return;
  const last = new Date(state.streak.lastDate);
  const now = new Date(today);
  const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
  if (diffDays > 1) {
    // missed at least one day, reset current streak
    state.streak.current = 0;
  }
};

export const setDailyGoalTarget = async (target, type = 'lessons') => {
  const state = await loadGamificationState();
  state.dailyGoal.target = target;
  state.dailyGoal.type = type;
  if (state.dailyGoal.todayProgress >= target && !state.dailyGoal.completedToday) {
    state.dailyGoal.completedToday = true;
    state.totalXP += xpRewards.dailyGoal;
    state.xpBreakdown.dailyGoals = (state.xpBreakdown.dailyGoals || 0) + xpRewards.dailyGoal;
  }
  await saveGamificationState(state);
  return state.dailyGoal;
};

// Activity completion: Lesson
export const awardLessonXP = async (pathId, moduleId, lessonId) => {
  const state = await loadGamificationState();
  const oldLevel = state.level;
  const breakdown = [];
  let totalAdded = 0;
  let newlyUnlockedAchievements = [];

  // Check if lesson already awarded
  const pathLessons = state.earnedXP.lessons[pathId] || {};
  const modLessons = pathLessons[moduleId] || [];

  if (modLessons.includes(lessonId)) {
    return {
      alreadyAwarded: true,
      totalAdded: 0,
      breakdown: [],
      leveledUp: false,
      newLevel: oldLevel,
      unlockedAchievements: [],
      currentXP: state.totalXP,
    };
  }

  // 1. Award Lesson XP
  modLessons.push(lessonId);
  pathLessons[moduleId] = modLessons;
  state.earnedXP.lessons[pathId] = pathLessons;
  state.totalXP += xpRewards.lesson;
  state.xpBreakdown.lessons = (state.xpBreakdown.lessons || 0) + xpRewards.lesson;
  totalAdded += xpRewards.lesson;
  breakdown.push({ title: 'Lesson Completed', xp: xpRewards.lesson });

  // 2. Check Module Bonus
  const pathData = learningContent[pathId];
  const modObj = pathData?.modules?.find((m) => m.id === moduleId);
  if (modObj && modObj.lessons) {
    const allLessonIds = modObj.lessons.map((l) => l.id);
    const completedAll = allLessonIds.every((id) => modLessons.includes(id));
    const pathMods = state.earnedXP.modules[pathId] || [];
    if (completedAll && !pathMods.includes(moduleId)) {
      pathMods.push(moduleId);
      state.earnedXP.modules[pathId] = pathMods;
      state.totalXP += xpRewards.moduleBonus;
      state.xpBreakdown.modules = (state.xpBreakdown.modules || 0) + xpRewards.moduleBonus;
      totalAdded += xpRewards.moduleBonus;
      breakdown.push({ title: 'Module Bonus', xp: xpRewards.moduleBonus });
    }
  }

  // 3. Check Learning Path Bonus
  if (pathData && pathData.modules) {
    const allModuleIds = pathData.modules.map((m) => m.id);
    const pathMods = state.earnedXP.modules[pathId] || [];
    const completedAllModules = allModuleIds.every((mId) => pathMods.includes(mId));
    if (completedAllModules && !state.earnedXP.paths[pathId]) {
      state.earnedXP.paths[pathId] = true;
      state.totalXP += xpRewards.pathBonus;
      state.xpBreakdown.paths = (state.xpBreakdown.paths || 0) + xpRewards.pathBonus;
      totalAdded += xpRewards.pathBonus;
      breakdown.push({ title: 'Path Completed Bonus', xp: xpRewards.pathBonus });
    }
  }

  // 4. Update Streak & Daily Goal
  const streakResult = updateStreakAndGoal(state, 'lesson');
  if (streakResult.goalAchieved) {
    breakdown.push({ title: 'Daily Goal Achieved', xp: xpRewards.dailyGoal });
    totalAdded += xpRewards.dailyGoal;
  }
  if (streakResult.streakMilestone) {
    breakdown.push({ title: '7-Day Streak Milestone', xp: xpRewards.streak7Bonus });
    totalAdded += xpRewards.streak7Bonus;
  }

  // 5. Evaluate Level Up
  const levelInfo = getLevelInfo(state.totalXP);
  const leveledUp = levelInfo.level > oldLevel;
  state.level = levelInfo.level;

  // 6. Evaluate Achievements
  newlyUnlockedAchievements = evaluateAchievements(state);

  // Record in history
  state.history.unshift({
    id: Date.now().toString(),
    type: 'lesson',
    title: `Completed lesson in ${pathId}`,
    amount: totalAdded,
    timestamp: new Date().toISOString(),
  });
  if (state.history.length > 50) state.history = state.history.slice(0, 50);

  await saveGamificationState(state);

  return {
    alreadyAwarded: false,
    totalAdded,
    breakdown,
    leveledUp,
    newLevel: levelInfo.level,
    newLevelTitle: levelInfo.title,
    unlockedAchievements: newlyUnlockedAchievements,
    currentXP: state.totalXP,
    streak: state.streak,
    dailyGoal: state.dailyGoal,
  };
};

// Activity completion: Assessment
export const awardAssessmentXP = async (assessmentId, scorePercent = 0, submissionId = null) => {
  const state = await loadGamificationState();
  const oldLevel = state.level;
  const breakdown = [];
  let totalAdded = 0;
  let newlyUnlockedAchievements = [];

  const key = submissionId || `${assessmentId}-${new Date().toISOString().split('T')[0]}`;
  const existingAssessment = state.earnedXP.assessments[assessmentId];

  // If this specific attempt already granted XP
  if (state.earnedXP.assessments[key]) {
    return {
      alreadyAwarded: true,
      totalAdded: 0,
      breakdown: [],
      leveledUp: false,
      newLevel: oldLevel,
      unlockedAchievements: [],
      currentXP: state.totalXP,
    };
  }

  // Record submission key to prevent refresh duplicate
  state.earnedXP.assessments[key] = {
    date: new Date().toISOString(),
    score: scorePercent,
  };

  // Base assessment XP: 30 XP
  state.totalXP += xpRewards.assessment;
  state.xpBreakdown.assessments = (state.xpBreakdown.assessments || 0) + xpRewards.assessment;
  totalAdded += xpRewards.assessment;
  breakdown.push({ title: 'Assessment Completed', xp: xpRewards.assessment });

  // 80%+ Score Bonus: 25 XP
  if (scorePercent >= 80) {
    state.totalXP += xpRewards.assessment80Bonus;
    state.xpBreakdown.assessments += xpRewards.assessment80Bonus;
    totalAdded += xpRewards.assessment80Bonus;
    breakdown.push({ title: 'High Score Bonus (80%+)', xp: xpRewards.assessment80Bonus });
  }

  // 100% Perfect Score Bonus: 50 XP
  if (scorePercent === 100) {
    state.totalXP += xpRewards.assessment100Bonus;
    state.xpBreakdown.assessments += xpRewards.assessment100Bonus;
    totalAdded += xpRewards.assessment100Bonus;
    breakdown.push({ title: 'Perfect Score Bonus (100%)', xp: xpRewards.assessment100Bonus });
  }

  // Track highest score per assessment
  if (!state.earnedXP.assessments[assessmentId]) {
    state.earnedXP.assessments[assessmentId] = {
      completedCount: 1,
      highestScore: scorePercent,
    };
  } else {
    state.earnedXP.assessments[assessmentId].completedCount = (state.earnedXP.assessments[assessmentId].completedCount || 0) + 1;
    state.earnedXP.assessments[assessmentId].highestScore = Math.max(
      state.earnedXP.assessments[assessmentId].highestScore || 0,
      scorePercent,
    );
  }

  // Update Streak & Daily Goal
  const streakResult = updateStreakAndGoal(state, 'assessment');
  if (streakResult.streakMilestone) {
    breakdown.push({ title: '7-Day Streak Milestone', xp: xpRewards.streak7Bonus });
    totalAdded += xpRewards.streak7Bonus;
  }

  // Check level up
  const levelInfo = getLevelInfo(state.totalXP);
  const leveledUp = levelInfo.level > oldLevel;
  state.level = levelInfo.level;

  // Evaluate achievements
  newlyUnlockedAchievements = evaluateAchievements(state, { assessmentScore: scorePercent });

  // Record in history
  state.history.unshift({
    id: Date.now().toString(),
    type: 'assessment',
    title: `Completed Assessment (${scorePercent}%)`,
    amount: totalAdded,
    timestamp: new Date().toISOString(),
  });
  if (state.history.length > 50) state.history = state.history.slice(0, 50);

  await saveGamificationState(state);

  return {
    alreadyAwarded: false,
    totalAdded,
    breakdown,
    leveledUp,
    newLevel: levelInfo.level,
    newLevelTitle: levelInfo.title,
    unlockedAchievements: newlyUnlockedAchievements,
    currentXP: state.totalXP,
    streak: state.streak,
  };
};

const updateStreakAndGoal = (state, activityType) => {
  const today = new Date().toISOString().split('T')[0];
  let goalAchieved = false;
  let streakMilestone = false;

  // 1. Streak
  const lastDate = state.streak.lastDate;
  state.streak.history[today] = (state.streak.history[today] || 0) + 1;

  if (lastDate !== today) {
    if (lastDate) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      if (lastDate === yesterdayStr) {
        state.streak.current += 1;
      } else {
        state.streak.current = 1;
      }
    } else {
      state.streak.current = 1;
    }

    state.streak.lastDate = today;
    if (state.streak.current > (state.streak.longest || 0)) {
      state.streak.longest = state.streak.current;
    }

    // 7-day milestone
    if (state.streak.current >= 7 && !state.earnedXP.streakMilestones['7']) {
      state.earnedXP.streakMilestones['7'] = true;
      state.totalXP += xpRewards.streak7Bonus;
      state.xpBreakdown.streaks = (state.xpBreakdown.streaks || 0) + xpRewards.streak7Bonus;
      streakMilestone = true;
    }
  }

  // 2. Daily Goal
  if (activityType === 'lesson') {
    state.dailyGoal.todayProgress = (state.dailyGoal.todayProgress || 0) + 1;
  }
  const target = state.dailyGoal.target || 1;
  if (state.dailyGoal.todayProgress >= target && !state.dailyGoal.completedToday) {
    state.dailyGoal.completedToday = true;
    if (!state.earnedXP.dailyGoal[today]) {
      state.earnedXP.dailyGoal[today] = true;
      state.totalXP += xpRewards.dailyGoal;
      state.xpBreakdown.dailyGoals = (state.xpBreakdown.dailyGoals || 0) + xpRewards.dailyGoal;
      goalAchieved = true;
    }
  }

  return { goalAchieved, streakMilestone };
};

export const evaluateAchievements = (state, context = {}) => {
  const newlyUnlocked = [];
  const now = new Date().toISOString();

  // Helper counts
  const totalLessons = Object.values(state.earnedXP.lessons).reduce((sum, modMap) => {
    return sum + Object.values(modMap).reduce((s, arr) => s + arr.length, 0);
  }, 0);

  const completedAssessmentIds = Object.keys(state.earnedXP.assessments).filter(
    (k) => !k.includes('-') && typeof state.earnedXP.assessments[k] === 'object' && state.earnedXP.assessments[k].completedCount,
  );
  const totalAssessments = completedAssessmentIds.length;

  const totalPaths = Object.keys(state.earnedXP.paths).length;
  const currentStreak = state.streak.current || 0;

  for (const ach of achievementList) {
    if (state.achievements[ach.id]?.unlocked) continue;

    let shouldUnlock = false;
    switch (ach.id) {
      case 'first_lesson':
        shouldUnlock = totalLessons >= 1;
        break;
      case 'ten_lessons':
        shouldUnlock = totalLessons >= 10;
        break;
      case 'twenty_five_lessons':
        shouldUnlock = totalLessons >= 25;
        break;
      case 'fifty_lessons':
        shouldUnlock = totalLessons >= 50;
        break;
      case 'first_assessment':
        shouldUnlock = totalAssessments >= 1;
        break;
      case 'assessment_80_plus':
        shouldUnlock =
          (context.assessmentScore && context.assessmentScore >= 80) ||
          Object.values(state.earnedXP.assessments).some((a) => a?.highestScore >= 80);
        break;
      case 'perfect_score':
        shouldUnlock =
          (context.assessmentScore && context.assessmentScore === 100) ||
          Object.values(state.earnedXP.assessments).some((a) => a?.highestScore === 100);
        break;
      case 'ten_assessments':
        shouldUnlock = totalAssessments >= 10;
        break;
      case 'streak_3':
        shouldUnlock = currentStreak >= 3;
        break;
      case 'streak_7':
        shouldUnlock = currentStreak >= 7;
        break;
      case 'streak_30':
        shouldUnlock = currentStreak >= 30;
        break;
      case 'path_starter':
        shouldUnlock = Object.keys(state.earnedXP.lessons).length >= 1;
        break;
      case 'path_finisher':
        shouldUnlock = totalPaths >= 1;
        break;
      case 'multiple_paths':
        shouldUnlock = totalPaths >= 3;
        break;
      default:
        break;
    }

    if (shouldUnlock) {
      state.achievements[ach.id] = { unlocked: true, date: now };
      newlyUnlocked.push({ ...ach, date: now });
    }
  }

  return newlyUnlocked;
};

export const getAchievementProgress = (achievementId, state) => {
  const totalLessons = Object.values(state.earnedXP?.lessons || {}).reduce((sum, modMap) => {
    return sum + Object.values(modMap).reduce((s, arr) => s + arr.length, 0);
  }, 0);

  const completedAssessmentIds = Object.keys(state.earnedXP?.assessments || {}).filter(
    (k) => !k.includes('-') && typeof state.earnedXP?.assessments[k] === 'object' && state.earnedXP.assessments[k].completedCount,
  );
  const totalAssessments = completedAssessmentIds.length;
  const totalPaths = Object.keys(state.earnedXP?.paths || {}).length;
  const currentStreak = state.streak?.current || 0;

  switch (achievementId) {
    case 'first_lesson':
      return { current: Math.min(1, totalLessons), target: 1, label: `${Math.min(1, totalLessons)}/1 lesson` };
    case 'ten_lessons':
      return { current: Math.min(10, totalLessons), target: 10, label: `${Math.min(10, totalLessons)}/10 lessons` };
    case 'twenty_five_lessons':
      return { current: Math.min(25, totalLessons), target: 25, label: `${Math.min(25, totalLessons)}/25 lessons` };
    case 'fifty_lessons':
      return { current: Math.min(50, totalLessons), target: 50, label: `${Math.min(50, totalLessons)}/50 lessons` };
    case 'first_assessment':
      return { current: Math.min(1, totalAssessments), target: 1, label: `${Math.min(1, totalAssessments)}/1 assessment` };
    case 'assessment_80_plus':
      const has80 = Object.values(state.earnedXP?.assessments || {}).some((a) => a?.highestScore >= 80);
      return { current: has80 ? 1 : 0, target: 1, label: has80 ? '80%+ scored' : 'Score 80%+ to unlock' };
    case 'perfect_score':
      const has100 = Object.values(state.earnedXP?.assessments || {}).some((a) => a?.highestScore === 100);
      return { current: has100 ? 1 : 0, target: 1, label: has100 ? '100% scored' : 'Score 100% to unlock' };
    case 'ten_assessments':
      return { current: Math.min(10, totalAssessments), target: 10, label: `${Math.min(10, totalAssessments)}/10 assessments` };
    case 'streak_3':
      return { current: Math.min(3, currentStreak), target: 3, label: `${Math.min(3, currentStreak)}/3 days` };
    case 'streak_7':
      return { current: Math.min(7, currentStreak), target: 7, label: `${Math.min(7, currentStreak)}/7 days` };
    case 'streak_30':
      return { current: Math.min(30, currentStreak), target: 30, label: `${Math.min(30, currentStreak)}/30 days` };
    case 'path_starter':
      const pathsStarted = Object.keys(state.earnedXP?.lessons || {}).length;
      return { current: Math.min(1, pathsStarted), target: 1, label: `${Math.min(1, pathsStarted)}/1 path` };
    case 'path_finisher':
      return { current: Math.min(1, totalPaths), target: 1, label: `${Math.min(1, totalPaths)}/1 path` };
    case 'multiple_paths':
      return { current: Math.min(3, totalPaths), target: 3, label: `${Math.min(3, totalPaths)}/3 paths` };
    default:
      return { current: 0, target: 1, label: '0/1' };
  }
};

export const getWeeklyActivityData = (state) => {
  const result = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = days[d.getDay()];
    const count = state.streak?.history?.[dateStr] || 0;
    result.push({
      date: dateStr,
      day: dayName,
      active: count > 0,
      count,
      isToday: i === 0,
    });
  }
  return result;
};

export const getGamificationStats = (state) => {
  const totalLessons = Object.values(state.earnedXP?.lessons || {}).reduce((sum, modMap) => {
    return sum + Object.values(modMap).reduce((s, arr) => s + arr.length, 0);
  }, 0);

  const completedAssessmentIds = Object.keys(state.earnedXP?.assessments || {}).filter(
    (k) => !k.includes('-') && typeof state.earnedXP?.assessments[k] === 'object' && state.earnedXP.assessments[k].completedCount,
  );
  const totalAssessments = completedAssessmentIds.length;
  const totalPaths = Object.keys(state.earnedXP?.paths || {}).length;
  const unlockedAchievementsCount = Object.values(state.achievements || {}).filter((a) => a.unlocked).length;

  return {
    totalXP: state.totalXP || 0,
    levelInfo: getLevelInfo(state.totalXP || 0),
    streak: state.streak?.current || 0,
    longestStreak: state.streak?.longest || 0,
    lessonsCompleted: totalLessons,
    assessmentsCompleted: totalAssessments,
    pathsCompleted: totalPaths,
    achievementsUnlocked: unlockedAchievementsCount,
    totalAchievements: achievementList.length,
    weeklyActivity: getWeeklyActivityData(state),
    xpBreakdown: state.xpBreakdown || defaultState.xpBreakdown,
  };
};

export const useGamification = () => {
  return {
    loadState: loadGamificationState,
    saveState: saveGamificationState,
    addXP: async (amt) => {
      const state = await loadGamificationState();
      state.totalXP += amt;
      const lvl = getLevelInfo(state.totalXP);
      state.level = lvl.level;
      await saveGamificationState(state);
      return lvl;
    },
    awardLessonXP,
    awardAssessmentXP,
    setDailyGoalTarget,
    getLevelInfo,
    getAchievementProgress,
    getWeeklyActivityData,
    getGamificationStats,
    levelThresholds,
    levelInfoMap,
    xpRewards,
  };
};
