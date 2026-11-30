// app/gamification-stats.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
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
  getGamificationStats,
} from '../utils/gamification';

export default function GamificationStatsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState(null);

  const loadStats = useCallback(async () => {
    const state = await loadGamificationState();
    const calculated = getGamificationStats(state);
    setStats(calculated);
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  if (!stats) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading Statistics...</Text>
      </View>
    );
  }

  const { levelInfo, xpBreakdown, weeklyActivity } = stats;

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <LucideIcons.ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gamification Statistics</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Card: Level & XP */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroSubtitle}>CURRENT RANK</Text>
              <Text style={styles.heroTitle}>
                Level {levelInfo.level}: {levelInfo.title}
              </Text>
              <Text style={styles.heroXP}>{stats.totalXP} Total XP Earned</Text>
            </View>
            <View style={styles.heroIconCircle}>
              <LucideIcons.Award size={32} color="#22D3EE" />
            </View>
          </View>

          <View style={styles.heroProgressWrap}>
            <View style={styles.heroProgressHeader}>
              <Text style={styles.heroProgressLabel}>
                {levelInfo.xpRemaining > 0
                  ? `${levelInfo.xpRemaining} XP to Level ${levelInfo.level + 1}`
                  : 'Max level reached!'}
              </Text>
              <Text style={styles.heroProgressPercent}>
                {levelInfo.progressPercent}%
              </Text>
            </View>
            <ProgressBar
              progress={levelInfo.progressPercent}
              height={8}
              color="#22D3EE"
              backgroundColor="rgba(34, 211, 238, 0.2)"
              style={{ marginTop: 6 }}
            />
          </View>
        </LinearGradient>

        {/* 2x2 Stats Grid */}
        <View style={styles.gridRow}>
          <Card style={styles.statCard}>
            <View style={styles.statIconCircleFlame}>
              <LucideIcons.Flame size={20} color="#F59E0B" />
            </View>
            <Text style={styles.statValue}>{stats.streak} Days</Text>
            <Text style={styles.statLabel}>Current Streak</Text>
            <Text style={styles.statSub}>Best: {stats.longestStreak} days</Text>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statIconCirclePurple}>
              <LucideIcons.BookCheck size={20} color="#8B5CF6" />
            </View>
            <Text style={styles.statValue}>{stats.lessonsCompleted}</Text>
            <Text style={styles.statLabel}>Lessons Done</Text>
            <Text style={styles.statSub}>+20 XP each</Text>
          </Card>
        </View>

        <View style={styles.gridRow}>
          <Card style={styles.statCard}>
            <View style={styles.statIconCircleCyan}>
              <LucideIcons.ClipboardCheck size={20} color="#22D3EE" />
            </View>
            <Text style={styles.statValue}>{stats.assessmentsCompleted}</Text>
            <Text style={styles.statLabel}>Assessments</Text>
            <Text style={styles.statSub}>Passed assessments</Text>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statIconCircleGreen}>
              <LucideIcons.Trophy size={20} color="#10B981" />
            </View>
            <Text style={styles.statValue}>
              {stats.achievementsUnlocked}/{stats.totalAchievements}
            </Text>
            <Text style={styles.statLabel}>Badges</Text>
            <Text style={styles.statSub}>
              {Math.round(
                (stats.achievementsUnlocked / stats.totalAchievements) * 100
              )}
              % unlocked
            </Text>
          </Card>
        </View>

        {/* Weekly Activity Breakdown */}
        <Text style={styles.sectionTitle}>Weekly Activity (Last 7 Days)</Text>
        <Card style={styles.weeklyCard}>
          <View style={styles.weeklyRow}>
            {weeklyActivity.map((dayItem, idx) => (
              <View key={idx} style={styles.weeklyCol}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      dayItem.active && styles.barFillActive,
                      dayItem.isToday && styles.barFillToday,
                      { height: dayItem.active ? Math.min(60, 20 + dayItem.count * 15) : 8 },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    styles.weekDayLabel,
                    dayItem.isToday && styles.weekDayLabelToday,
                  ]}
                >
                  {dayItem.day}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.weeklyFooter}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
              <Text style={styles.legendText}>Active Day</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#22D3EE' }]} />
              <Text style={styles.legendText}>Today</Text>
            </View>
          </View>
        </Card>

        {/* XP Source Breakdown */}
        <Text style={styles.sectionTitle}>XP Breakdown by Activity</Text>
        <Card style={styles.breakdownCard}>
          {[
            { label: 'Lessons Completed', xp: xpBreakdown.lessons, color: '#8B5CF6' },
            { label: 'Module Completion Bonuses', xp: xpBreakdown.modules, color: '#A78BFA' },
            { label: 'Learning Path Bonuses', xp: xpBreakdown.paths, color: '#6366F1' },
            { label: 'Assessments & Bonuses', xp: xpBreakdown.assessments, color: '#22D3EE' },
            { label: 'Daily Goal Rewards', xp: xpBreakdown.dailyGoals, color: '#10B981' },
            { label: 'Streak Milestones', xp: xpBreakdown.streaks, color: '#F59E0B' },
          ].map((item, index) => {
            const pct =
              stats.totalXP > 0
                ? Math.min(100, Math.round((item.xp / stats.totalXP) * 100))
                : 0;
            return (
              <View key={index} style={styles.breakdownItem}>
                <View style={styles.breakdownHeader}>
                  <View style={styles.breakdownLabelRow}>
                    <View
                      style={[styles.breakdownDot, { backgroundColor: item.color }]}
                    />
                    <Text style={styles.breakdownLabel}>{item.label}</Text>
                  </View>
                  <Text style={styles.breakdownXP}>{item.xp} XP</Text>
                </View>
                <ProgressBar
                  progress={pct}
                  height={5}
                  color={item.color}
                  backgroundColor="rgba(255, 255, 255, 0.05)"
                  style={{ marginTop: 4 }}
                />
              </View>
            );
          })}
        </Card>

        {/* Action Button to Achievements */}
        <TouchableOpacity
          style={styles.achievementsBtn}
          onPress={() => router.push('/achievements')}
        >
          <LinearGradient
            colors={Colors.primaryGradient || ['#8B5CF6', '#6D28D9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.achievementsBtnInner}
          >
            <LucideIcons.Trophy size={18} color="#FFFFFF" />
            <Text style={styles.achievementsBtnText}>View All Badges & Achievements</Text>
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
  heroCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
    marginBottom: Spacing.md,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroSubtitle: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: '#22D3EE',
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: 2,
  },
  heroXP: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  heroIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroProgressWrap: {
    marginTop: Spacing.md,
  },
  heroProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroProgressLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  heroProgressPercent: {
    fontSize: Typography.sizes.xs,
    color: '#22D3EE',
    fontWeight: Typography.weights.bold,
  },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  statCard: {
    flex: 1,
    padding: Spacing.md,
  },
  statIconCircleFlame: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  statIconCirclePurple: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  statIconCircleCyan: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  statIconCircleGreen: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  statValue: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  statLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statSub: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  weeklyCard: {
    padding: Spacing.md,
  },
  weeklyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 90,
    paddingBottom: Spacing.xs,
  },
  weeklyCol: {
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  barTrack: {
    height: 60,
    width: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 7,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 7,
  },
  barFillActive: {
    backgroundColor: '#F59E0B',
  },
  barFillToday: {
    backgroundColor: '#22D3EE',
  },
  weekDayLabel: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  weekDayLabelToday: {
    color: '#22D3EE',
    fontWeight: Typography.weights.bold,
  },
  weeklyFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.lg,
    marginTop: Spacing.sm,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  breakdownCard: {
    padding: Spacing.md,
  },
  breakdownItem: {
    marginBottom: Spacing.sm,
  },
  breakdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breakdownDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  breakdownLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.text,
  },
  breakdownXP: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
  },
  achievementsBtn: {
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  achievementsBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 14,
  },
  achievementsBtnText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
  },
});
