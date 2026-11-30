// app/achievements.js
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
import { achievementList } from '../data/achievements';
import {
  loadGamificationState,
  getAchievementProgress,
} from '../utils/gamification';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function AchievementsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [state, setState] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'unlocked', 'locked'
  const [categoryFilter, setCategoryFilter] = useState('All'); // 'All', 'Learning', 'Assessment', 'Streak', 'Path'

  const refreshData = useCallback(async () => {
    const loaded = await loadGamificationState();
    setState(loaded);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  if (!state) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading achievements...</Text>
      </View>
    );
  }

  const unlockedCount = Object.values(state.achievements || {}).filter(
    (a) => a.unlocked
  ).length;
  const totalCount = achievementList.length;
  const overallPercent = Math.round((unlockedCount / totalCount) * 100);

  // Filter list
  const filteredAchievements = achievementList.filter((ach) => {
    const isUnlocked = state.achievements?.[ach.id]?.unlocked;

    // Status filter
    if (statusFilter === 'unlocked' && !isUnlocked) return false;
    if (statusFilter === 'locked' && isUnlocked) return false;

    // Category filter
    if (categoryFilter !== 'All' && ach.category !== categoryFilter) return false;

    return true;
  });

  const categories = ['All', 'Learning', 'Assessment', 'Streak', 'Path'];

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <LucideIcons.ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Achievements & Badges</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Summary Card */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.summaryCard}
        >
          <View style={styles.summaryTop}>
            <View>
              <Text style={styles.summaryLabel}>Total Unlocked</Text>
              <Text style={styles.summaryValue}>
                {unlockedCount} <Text style={styles.summaryTotal}>/ {totalCount}</Text>
              </Text>
            </View>
            <View style={styles.trophyCircle}>
              <LucideIcons.Trophy size={28} color="#22D3EE" />
            </View>
          </View>

          <ProgressBar
            progress={overallPercent}
            height={8}
            color="#22D3EE"
            backgroundColor="rgba(34, 211, 238, 0.2)"
            style={{ marginTop: Spacing.md }}
          />
          <Text style={styles.summaryPercentText}>{overallPercent}% Completed</Text>
        </LinearGradient>

        {/* Status Filter Tabs (All / Unlocked / Locked) */}
        <View style={styles.statusTabs}>
          {['all', 'unlocked', 'locked'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.statusTab,
                statusFilter === tab && styles.statusTabActive,
              ]}
              onPress={() => setStatusFilter(tab)}
            >
              <Text
                style={[
                  styles.statusTabText,
                  statusFilter === tab && styles.statusTabTextActive,
                ]}
              >
                {tab === 'all'
                  ? `All (${totalCount})`
                  : tab === 'unlocked'
                  ? `Unlocked (${unlockedCount})`
                  : `Locked (${totalCount - unlockedCount})`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryPill,
                categoryFilter === cat && styles.categoryPillActive,
              ]}
              onPress={() => setCategoryFilter(cat)}
            >
              <Text
                style={[
                  styles.categoryPillText,
                  categoryFilter === cat && styles.categoryPillTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Achievements List */}
        {filteredAchievements.length === 0 ? (
          <View style={styles.emptyContainer}>
            <LucideIcons.Award size={48} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No Achievements Found</Text>
            <Text style={styles.emptySubtitle}>
              Try changing your filter settings to see more achievements.
            </Text>
          </View>
        ) : (
          filteredAchievements.map((ach) => {
            const isUnlocked = state.achievements?.[ach.id]?.unlocked;
            const unlockDate = state.achievements?.[ach.id]?.date;
            const progressInfo = getAchievementProgress(ach.id, state);
            const IconComponent = LucideIcons[ach.icon] || LucideIcons.Award;
            const progressPercent = Math.min(
              100,
              Math.round((progressInfo.current / progressInfo.target) * 100)
            );

            return (
              <Card
                key={ach.id}
                style={[
                  styles.achievementCard,
                  !isUnlocked && styles.achievementCardLocked,
                ]}
              >
                <View style={styles.cardHeader}>
                  <View
                    style={[
                      styles.iconWrap,
                      isUnlocked ? styles.iconWrapUnlocked : styles.iconWrapLocked,
                    ]}
                  >
                    <IconComponent
                      size={26}
                      color={isUnlocked ? '#FFFFFF' : Colors.textMuted}
                    />
                  </View>

                  <View style={styles.cardInfo}>
                    <View style={styles.titleRow}>
                      <Text style={styles.achTitle}>{ach.title}</Text>
                      <View
                        style={[
                          styles.categoryBadge,
                          isUnlocked && styles.categoryBadgeUnlocked,
                        ]}
                      >
                        <Text style={styles.categoryBadgeText}>{ach.category}</Text>
                      </View>
                    </View>
                    <Text style={styles.achDesc}>{ach.description}</Text>
                  </View>
                </View>

                {/* Status Bottom Section */}
                <View style={styles.cardFooter}>
                  {isUnlocked ? (
                    <View style={styles.unlockedRow}>
                      <LucideIcons.CheckCircle2 size={16} color="#10B981" />
                      <Text style={styles.unlockedText}>
                        Unlocked on {new Date(unlockDate).toLocaleDateString()}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.lockedProgressRow}>
                      <View style={styles.progressHeaderRow}>
                        <Text style={styles.lockedProgressLabel}>Progress</Text>
                        <Text style={styles.lockedProgressCount}>
                          {progressInfo.label}
                        </Text>
                      </View>
                      <ProgressBar
                        progress={progressPercent}
                        height={5}
                        color="#8B5CF6"
                        backgroundColor="rgba(139, 92, 246, 0.15)"
                        style={{ marginTop: 4 }}
                      />
                    </View>
                  )}
                </View>
              </Card>
            );
          })
        )}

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
  summaryCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
    marginBottom: Spacing.md,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: 2,
  },
  summaryTotal: {
    fontSize: Typography.sizes.md,
    color: Colors.textMuted,
    fontWeight: Typography.weights.normal,
  },
  trophyCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryPercentText: {
    fontSize: Typography.sizes.xs,
    color: '#22D3EE',
    fontWeight: Typography.weights.semibold,
    marginTop: 6,
    textAlign: 'right',
  },
  statusTabs: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: 3,
    marginBottom: Spacing.sm,
  },
  statusTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: BorderRadius.md,
  },
  statusTabActive: {
    backgroundColor: Colors.primary,
  },
  statusTabText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  statusTabTextActive: {
    color: '#FFFFFF',
    fontWeight: Typography.weights.bold,
  },
  categoryScroll: {
    gap: Spacing.xs,
    paddingVertical: Spacing.xs,
    marginBottom: Spacing.md,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryPillActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderColor: Colors.primary,
  },
  categoryPillText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  categoryPillTextActive: {
    color: '#FFFFFF',
    fontWeight: Typography.weights.semibold,
  },
  achievementCard: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  achievementCardLocked: {
    opacity: 0.8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapUnlocked: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
  },
  iconWrapLocked: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  cardInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  achTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  categoryBadgeUnlocked: {
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
  },
  categoryBadgeText: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  achDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 16,
  },
  cardFooter: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  unlockedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  unlockedText: {
    fontSize: Typography.sizes.xs,
    color: '#10B981',
    fontWeight: Typography.weights.medium,
  },
  lockedProgressRow: {
    width: '100%',
  },
  progressHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lockedProgressLabel: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  lockedProgressCount: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  emptySubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
    maxWidth: 240,
  },
});
