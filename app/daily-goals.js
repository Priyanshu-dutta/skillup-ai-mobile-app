// app/daily-goals.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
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
import ProgressBar from '../components/ProgressBar';
import {
  loadGamificationState,
  setDailyGoalTarget,
} from '../utils/gamification';

export default function DailyGoalsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [state, setState] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(1);
  const [selectedType, setSelectedType] = useState('lessons');
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    const loaded = await loadGamificationState();
    setState(loaded);
    setSelectedTarget(loaded.dailyGoal?.target || 1);
    setSelectedType(loaded.dailyGoal?.type || 'lessons');
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = async () => {
    setSaving(true);
    await setDailyGoalTarget(selectedTarget, selectedType);
    setSaving(false);
    Alert.alert('Daily Goal Updated', 'Your daily learning goal has been saved!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  if (!state) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading Daily Goals...</Text>
      </View>
    );
  }

  const currentGoal = state.dailyGoal;
  const progress = currentGoal?.todayProgress || 0;
  const isDone = currentGoal?.completedToday || progress >= currentGoal?.target;
  const percent = Math.min(
    100,
    Math.round((progress / (currentGoal?.target || 1)) * 100)
  );

  const goalOptions = [
    {
      target: 1,
      type: 'lessons',
      title: 'Casual Learner',
      subtitle: '1 lesson per day',
      desc: 'Great for building consistency with minimal daily commitment.',
      icon: 'BookOpen',
    },
    {
      target: 2,
      type: 'lessons',
      title: 'Regular Learner',
      subtitle: '2 lessons per day',
      desc: 'The recommended pace for steady progress and retention.',
      icon: 'Zap',
      recommended: true,
    },
    {
      target: 3,
      type: 'lessons',
      title: 'Intensive Learner',
      subtitle: '3 lessons per day',
      desc: 'Fast-track your mastery with high-impact daily sessions.',
      icon: 'Flame',
    },
    {
      target: 30,
      type: 'minutes',
      title: 'Time Dedicated',
      subtitle: '30 minutes per day',
      desc: 'Focus on focused study blocks regardless of lesson length.',
      icon: 'Clock',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <LucideIcons.ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Learning Goal</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Today's Progress Card */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.progressCard}
        >
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressLabel}>TODAY'S STATUS</Text>
              <Text style={styles.progressTitle}>
                {isDone ? 'Goal Completed! 🎉' : 'Keep Going! 💪'}
              </Text>
              <Text style={styles.progressSub}>
                {progress} of {currentGoal?.target}{' '}
                {currentGoal?.type === 'minutes' ? 'minutes' : 'lessons'} completed
              </Text>
            </View>
            <View
              style={[
                styles.iconGlowCircle,
                isDone && styles.iconGlowCircleDone,
              ]}
            >
              {isDone ? (
                <LucideIcons.CheckCircle2 size={32} color="#10B981" />
              ) : (
                <LucideIcons.Target size={32} color="#22D3EE" />
              )}
            </View>
          </View>

          <ProgressBar
            progress={percent}
            height={8}
            color={isDone ? '#10B981' : '#22D3EE'}
            backgroundColor="rgba(34, 211, 238, 0.2)"
            style={{ marginTop: Spacing.md }}
          />

          <View style={styles.rewardNotice}>
            <LucideIcons.Sparkles size={14} color="#F59E0B" />
            <Text style={styles.rewardNoticeText}>
              Earn +30 bonus XP every day you complete your goal!
            </Text>
          </View>
        </LinearGradient>

        {/* Goal Selector Header */}
        <Text style={styles.sectionTitle}>Select Your Daily Target</Text>
        <Text style={styles.sectionSub}>
          Choose how much you want to achieve each day. You can change this at any time.
        </Text>

        {/* Goal Options List */}
        <View style={styles.optionsList}>
          {goalOptions.map((opt, idx) => {
            const isSelected =
              selectedTarget === opt.target && selectedType === opt.type;
            const IconComp = LucideIcons[opt.icon] || LucideIcons.Target;

            return (
              <TouchableOpacity
                key={idx}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedTarget(opt.target);
                  setSelectedType(opt.type);
                }}
              >
                <Card
                  style={[
                    styles.optionCard,
                    isSelected && styles.optionCardSelected,
                  ]}
                >
                  <View style={styles.optionHeader}>
                    <View style={styles.optionLeft}>
                      <View
                        style={[
                          styles.optionIconCircle,
                          isSelected && styles.optionIconCircleSelected,
                        ]}
                      >
                        <IconComp
                          size={22}
                          color={isSelected ? '#FFFFFF' : Colors.textSecondary}
                        />
                      </View>
                      <View>
                        <View style={styles.titleWithBadge}>
                          <Text
                            style={[
                              styles.optionTitle,
                              isSelected && styles.optionTitleSelected,
                            ]}
                          >
                            {opt.title}
                          </Text>
                          {opt.recommended && (
                            <View style={styles.recommendedBadge}>
                              <Text style={styles.recommendedText}>Popular</Text>
                            </View>
                          )}
                        </View>
                        <Text style={styles.optionSubtitle}>{opt.subtitle}</Text>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.radioCircle,
                        isSelected && styles.radioCircleSelected,
                      ]}
                    >
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </View>

                  <Text style={styles.optionDesc}>{opt.desc}</Text>
                </Card>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={styles.saveBtn}
          activeOpacity={0.85}
          onPress={handleSave}
          disabled={saving}
        >
          <LinearGradient
            colors={Colors.primaryGradient || ['#8B5CF6', '#6D28D9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.saveBtnInner}
          >
            <Text style={styles.saveBtnText}>
              {saving ? 'Saving...' : 'Set Daily Goal'}
            </Text>
          </LinearGradient>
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
  progressCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
    marginBottom: Spacing.lg,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: '#22D3EE',
    letterSpacing: 1,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: 2,
  },
  progressSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  iconGlowCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconGlowCircleDone: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  rewardNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.md,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.md,
  },
  rewardNoticeText: {
    fontSize: Typography.sizes.xs,
    color: '#F59E0B',
    fontWeight: Typography.weights.medium,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  sectionSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  optionsList: {
    gap: Spacing.sm,
  },
  optionCard: {
    padding: Spacing.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  optionCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(139, 92, 246, 0.08)',
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  optionIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionIconCircleSelected: {
    backgroundColor: Colors.primary,
  },
  titleWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  optionTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  optionTitleSelected: {
    color: '#FFFFFF',
  },
  recommendedBadge: {
    backgroundColor: 'rgba(34, 211, 238, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  recommendedText: {
    fontSize: 9,
    fontWeight: Typography.weights.bold,
    color: '#22D3EE',
  },
  optionSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    borderColor: Colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  optionDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: Spacing.sm,
    lineHeight: 16,
  },
  saveBtn: {
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  saveBtnInner: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
  },
});
