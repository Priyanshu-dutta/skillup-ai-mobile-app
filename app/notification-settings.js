// app/notification-settings.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as LucideIcons from 'lucide-react-native';
import Colors from '../constants/colors';
import Typography, { BorderRadius, Spacing } from '../constants/typography';
import Card from '../components/Card';
import {
  loadNotificationSettings,
  saveNotificationSettings,
  reminderTimeOptions,
  triggerLocalNotification,
} from '../utils/notifications';

export default function NotificationSettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    const loaded = await loadNotificationSettings();
    setSettings(loaded);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (!settings) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading Notification Settings...</Text>
      </View>
    );
  }

  const updateSetting = async (key, val) => {
    const updated = { ...settings, [key]: val };
    setSettings(updated);
    await saveNotificationSettings(updated);
  };

  const handleTestNotification = () => {
    if (!settings.masterEnabled) {
      Alert.alert(
        'Notifications Disabled',
        'Please enable master notifications first to receive reminders.'
      );
      return;
    }
    triggerLocalNotification(
      '🚀 Time to Level Up!',
      'This is a sample reminder from SkillUp AI. Keep learning and growing!'
    );
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <LucideIcons.ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification Settings</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Master Toggle Card */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.masterCard}
        >
          <View style={styles.masterRow}>
            <View style={styles.masterLeft}>
              <View style={styles.bellIconCircle}>
                <LucideIcons.Bell size={24} color="#22D3EE" />
              </View>
              <View>
                <Text style={styles.masterTitle}>Allow Notifications</Text>
                <Text style={styles.masterSub}>
                  {settings.masterEnabled ? 'All reminders active' : 'Notifications paused'}
                </Text>
              </View>
            </View>
            <Switch
              value={settings.masterEnabled}
              onValueChange={(val) => updateSetting('masterEnabled', val)}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={settings.masterEnabled ? '#22D3EE' : '#9CA3AF'}
            />
          </View>
        </LinearGradient>

        {/* Reminder Time Selection */}
        <Text style={styles.sectionTitle}>Daily Reminder Time</Text>
        <Card style={styles.timeCard}>
          <Text style={styles.timeDesc}>
            Select the time of day you would like to receive learning reminders:
          </Text>
          <View style={styles.timePills}>
            {reminderTimeOptions.map((opt) => {
              const isSelected = settings.dailyReminderTime === opt.value;
              return (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.timePill,
                    isSelected && styles.timePillSelected,
                  ]}
                  onPress={() => updateSetting('dailyReminderTime', opt.value)}
                >
                  <Text
                    style={[
                      styles.timePillText,
                      isSelected && styles.timePillTextSelected,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Individual Reminders */}
        <Text style={styles.sectionTitle}>Reminder Types</Text>
        <Card style={styles.optionsCard}>
          {/* Daily Learning Reminder */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <View style={styles.toggleTitleRow}>
                <LucideIcons.BookOpen size={18} color="#8B5CF6" />
                <Text style={styles.toggleTitle}>Daily Learning Reminder</Text>
              </View>
              <Text style={styles.toggleDesc}>
                A friendly nudge to complete a lesson and build daily consistency.
              </Text>
            </View>
            <Switch
              value={settings.dailyReminder && settings.masterEnabled}
              disabled={!settings.masterEnabled}
              onValueChange={(val) => updateSetting('dailyReminder', val)}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          {/* Daily Goal Reminder */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <View style={styles.toggleTitleRow}>
                <LucideIcons.Target size={18} color="#22D3EE" />
                <Text style={styles.toggleTitle}>Daily Goal Reminder</Text>
              </View>
              <Text style={styles.toggleDesc}>
                Alerts if your daily goal is incomplete before the day ends.
              </Text>
            </View>
            <Switch
              value={settings.dailyGoalReminder && settings.masterEnabled}
              disabled={!settings.masterEnabled}
              onValueChange={(val) => updateSetting('dailyGoalReminder', val)}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          {/* Streak Reminder */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <View style={styles.toggleTitleRow}>
                <LucideIcons.Flame size={18} color="#F59E0B" />
                <Text style={styles.toggleTitle}>Streak Saver Alert</Text>
              </View>
              <Text style={styles.toggleDesc}>
                Protect your learning streak before midnight arrives.
              </Text>
            </View>
            <Switch
              value={settings.streakReminder && settings.masterEnabled}
              disabled={!settings.masterEnabled}
              onValueChange={(val) => updateSetting('streakReminder', val)}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          {/* Achievement Notifications */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <View style={styles.toggleTitleRow}>
                <LucideIcons.Trophy size={18} color="#10B981" />
                <Text style={styles.toggleTitle}>Achievement Celebrations</Text>
              </View>
              <Text style={styles.toggleDesc}>
                Get recognized whenever you unlock a new badge or rank.
              </Text>
            </View>
            <Switch
              value={settings.achievementNotifications && settings.masterEnabled}
              disabled={!settings.masterEnabled}
              onValueChange={(val) =>
                updateSetting('achievementNotifications', val)
              }
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          {/* Assessment Reminders */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <View style={styles.toggleTitleRow}>
                <LucideIcons.ClipboardCheck size={18} color="#6366F1" />
                <Text style={styles.toggleTitle}>Assessment Reminders</Text>
              </View>
              <Text style={styles.toggleDesc}>
                Periodic recommendations to test and benchmark your skills.
              </Text>
            </View>
            <Switch
              value={settings.assessmentReminders && settings.masterEnabled}
              disabled={!settings.masterEnabled}
              onValueChange={(val) =>
                updateSetting('assessmentReminders', val)
              }
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </Card>

        {/* Test Notification Button */}
        <TouchableOpacity
          style={styles.testBtn}
          activeOpacity={0.8}
          onPress={handleTestNotification}
        >
          <View style={styles.testBtnInner}>
            <LucideIcons.Send size={18} color="#22D3EE" />
            <Text style={styles.testBtnText}>Send Test Reminder</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: Typography.sizes.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    padding: Spacing.xs,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  masterCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
    marginBottom: Spacing.md,
  },
  masterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  masterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  bellIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  masterTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  masterSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  timeCard: {
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  timeDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  timePills: {
    gap: Spacing.xs,
  },
  timePill: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  timePillSelected: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderColor: Colors.primary,
  },
  timePillText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  timePillTextSelected: {
    color: '#FFFFFF',
    fontWeight: Typography.weights.semibold,
  },
  optionsCard: {
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  toggleInfo: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  toggleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  toggleTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  toggleDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: 4,
    lineHeight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },
  testBtn: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(34, 211, 238, 0.4)',
    backgroundColor: 'rgba(34, 211, 238, 0.1)',
    overflow: 'hidden',
    marginTop: Spacing.sm,
  },
  testBtnInner: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: 12,
  },
  testBtnText: {
    color: '#22D3EE',
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
  },
});
