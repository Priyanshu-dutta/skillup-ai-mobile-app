// utils/notifications.js
// Local notification & reminder management utility.
// Persists settings to AsyncStorage and provides scheduling, permission handling, and in-app alerts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const SETTINGS_KEY = 'notificationSettings';
const SCHEDULED_KEY = 'scheduledReminders';

export const defaultNotificationSettings = {
  masterEnabled: true,
  dailyReminder: true,
  dailyReminderTime: '20:00', // 8:00 PM
  dailyGoalReminder: true,
  streakReminder: true,
  achievementNotifications: true,
  assessmentReminders: true,
  permissionGranted: true,
};

export const reminderTimeOptions = [
  { label: 'Morning (09:00 AM)', value: '09:00' },
  { label: 'Midday (12:00 PM)', value: '12:00' },
  { label: 'Evening (06:00 PM)', value: '18:00' },
  { label: 'Night (08:00 PM)', value: '20:00' },
  { label: 'Late Night (09:30 PM)', value: '21:30' },
];

export const dailyLearningMessages = [
  'Time to level up! Continue your learning journey today 🚀',
  "A little learning every day goes a long way. Let's complete a lesson!",
  'Your future self will thank you for learning today!',
  'Consistent learners achieve mastery. What skill will you grow today?',
];

export const loadNotificationSettings = async () => {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (raw) {
      return { ...defaultNotificationSettings, ...JSON.parse(raw) };
    }
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultNotificationSettings));
    return defaultNotificationSettings;
  } catch (e) {
    console.error('Failed to load notification settings', e);
    return defaultNotificationSettings;
  }
};

export const saveNotificationSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    await rescheduleNotifications(settings);
  } catch (e) {
    console.error('Failed to save notification settings', e);
  }
};

export const requestNotificationPermission = async () => {
  try {
    const current = await loadNotificationSettings();
    current.permissionGranted = true;
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(current));
    return true;
  } catch (e) {
    return false;
  }
};

export const rescheduleNotifications = async (settings) => {
  if (!settings.masterEnabled) {
    await AsyncStorage.setItem(SCHEDULED_KEY, JSON.stringify([]));
    return;
  }

  const scheduled = [];
  const randomMsg =
    dailyLearningMessages[Math.floor(Math.random() * dailyLearningMessages.length)];

  if (settings.dailyReminder) {
    scheduled.push({
      id: 'daily_learning',
      type: 'daily',
      time: settings.dailyReminderTime,
      title: 'Time to Level Up! 🚀',
      body: randomMsg,
    });
  }

  if (settings.streakReminder) {
    scheduled.push({
      id: 'streak_protection',
      type: 'streak',
      time: '21:00',
      title: '🔥 Your learning streak is waiting!',
      body: 'Complete a lesson to keep your streak alive and earn milestone XP bonuses.',
    });
  }

  if (settings.dailyGoalReminder) {
    scheduled.push({
      id: 'daily_goal',
      type: 'goal',
      time: settings.dailyReminderTime,
      title: '🎯 Daily Goal Reminder',
      body: 'Your daily learning goal is incomplete. Finish a lesson today to collect your +30 bonus XP!',
    });
  }

  if (settings.assessmentReminders) {
    scheduled.push({
      id: 'assessment_practice',
      type: 'assessment',
      time: '18:00',
      title: '📝 Test Your Knowledge',
      body: 'Take an assessment to gauge your progress and unlock performance bonuses!',
    });
  }

  await AsyncStorage.setItem(SCHEDULED_KEY, JSON.stringify(scheduled));
};

export const triggerLocalNotification = (title, body) => {
  Alert.alert(title, body, [
    { text: 'Start Learning', onPress: () => {} },
    { text: 'Dismiss', style: 'cancel' },
  ]);
};

export const checkAndTriggerStreakReminder = async (streak) => {
  const settings = await loadNotificationSettings();
  if (!settings.masterEnabled || !settings.streakReminder) return;

  const current = streak?.current || 0;
  const today = new Date().toISOString().split('T')[0];
  const lastDate = streak?.lastDate;

  // If user has streak > 0 but hasn't practiced today
  if (current > 0 && lastDate !== today) {
    triggerLocalNotification(
      '🔥 Streak Saver Alert',
      `Your ${current}-day streak is waiting! Complete a lesson today to keep it alive.`
    );
  }
};

export const checkAndTriggerDailyGoalReminder = async (dailyGoal) => {
  const settings = await loadNotificationSettings();
  if (!settings.masterEnabled || !settings.dailyGoalReminder) return;

  const target = dailyGoal?.target || 1;
  const progress = dailyGoal?.todayProgress || 0;
  const isDone = dailyGoal?.completedToday || progress >= target;

  if (!isDone) {
    triggerLocalNotification(
      '🎯 Daily Goal Incomplete',
      `You've completed ${progress}/${target} toward your daily goal. Finish it now for +30 bonus XP!`
    );
  }
};

export const notifyAchievementUnlocked = async (achievement) => {
  const settings = await loadNotificationSettings();
  if (!settings.masterEnabled || !settings.achievementNotifications) return;

  triggerLocalNotification(
    '🏆 New Achievement Unlocked!',
    `Congratulations! You unlocked "${achievement.title}": ${achievement.description}`
  );
};
