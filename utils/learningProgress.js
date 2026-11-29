// utils/learningProgress.js
// Helper utilities for persisting learning path progress using AsyncStorage.
// Stores an array of progress entries, each keyed by learningPathId.

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'learningProgress';

/**
 * Load all learning progress entries.
 * @returns {Promise<Array>} Array of progress objects.
 */
export const loadProgress = async () => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to load learning progress', e);
    return [];
  }
};

/**
 * Save or update a progress entry for a specific learning path.
 * @param {Object} entry - { id, completedModules: [], completedLessons: { [moduleId]: [lessonId] }, startedAt, completedAt }
 */
export const saveProgress = async (entry) => {
  try {
    const existing = await loadProgress();
    const filtered = existing.filter((e) => e.id !== entry.id);
    const newList = [entry, ...filtered];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
  } catch (e) {
    console.error('Failed to save learning progress', e);
  }
};

/**
 * Update lesson completion status within a learning path.
 * @param {string} pathId - Learning path identifier.
 * @param {string|number} moduleId - Module identifier.
 * @param {string|number} lessonId - Lesson identifier.
 */
export const markLessonCompleted = async (pathId, moduleId, lessonId) => {
  const progress = await loadProgress();
  const entryIdx = progress.findIndex((e) => e.id === pathId);
  let entry;
  if (entryIdx === -1) {
    entry = {
      id: pathId,
      completedModules: [],
      completedLessons: {},
      startedAt: new Date().toISOString(),
      completedAt: null,
    };
    progress.unshift(entry);
  } else {
    entry = progress[entryIdx];
  }

  // Ensure module entry exists
  if (!entry.completedLessons[moduleId]) {
    entry.completedLessons[moduleId] = [];
  }
  if (!entry.completedLessons[moduleId].includes(lessonId)) {
    entry.completedLessons[moduleId].push(lessonId);
  }

  // Persist
  await saveProgress(entry);
};

/**
 * Mark entire learning path as completed.
 * @param {string} pathId
 */
export const markPathCompleted = async (pathId) => {
  const progress = await loadProgress();
  const entry = progress.find((e) => e.id === pathId);
  if (entry) {
    entry.completedAt = new Date().toISOString();
    await saveProgress(entry);
  }
};

/**
 * Compute progress percentage for a path given totalModules and totalLessons per module.
 * Caller should supply the structure of modules/lessons to calculate accurately.
 */
export const computeProgress = (entry, totalModules, lessonsPerModule) => {
  if (!entry) return 0;
  const completedLessonCount = Object.values(entry.completedLessons).reduce(
    (sum, arr) => sum + arr.length,
    0,
  );
  const totalLessonCount = totalModules * lessonsPerModule; // simplistic assumption
  return totalLessonCount ? Math.round((completedLessonCount / totalLessonCount) * 100) : 0;
};
