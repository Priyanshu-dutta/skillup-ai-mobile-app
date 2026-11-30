import React, { useState, useEffect, useCallback } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Trophy, BookOpen, Flame, Target, ArrowRight,
  TrendingUp, Clock, CheckCircle, Award, Sparkles, ChevronRight,
} from 'lucide-react-native';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import ProgressBar from '../../components/ProgressBar';
import ActivityItem from '../../components/ActivityItem';
import SkillCard from '../../components/SkillCard';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { Spacing, BorderRadius } from '../../constants/typography';
import { userData } from '../../data/user';
import { learningPaths } from '../../data/learningPaths';
import LearningPathCard from '../../components/learning/LearningPathCard';
import { useLearningPaths } from '../../hooks/useLearningPaths';
import { markPathCompleted } from '../../utils/learningProgress';
import XPLevelCard from '../../components/gamification/XPLevelCard';
import StreakCard from '../../components/gamification/StreakCard';
import DailyGoalCard from '../../components/gamification/DailyGoalCard';
import {
  loadGamificationState,
  getLevelInfo,
  getWeeklyActivityData,
} from '../../utils/gamification';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [gamificationState, setGamificationState] = useState(null);

  const refreshGamification = useCallback(async () => {
    const st = await loadGamificationState();
    setGamificationState(st);
  }, []);

  useEffect(() => {
    refreshGamification();
  }, [refreshGamification]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>
              {getGreeting()}, Learner 👋
            </Text>
            <Text style={styles.subtitle}>
              Ready to grow your skills today?
            </Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={() => router.push('/profile')}>
            <Text style={styles.avatarText}>{userData.initials}</Text>
          </TouchableOpacity>
        </View>

        {/* Gamification Level & XP Card */}
        {gamificationState && (
          <XPLevelCard
            levelInfo={getLevelInfo(gamificationState.totalXP)}
            onPress={() => router.push('/gamification-stats')}
          />
        )}

        {/* Streak & Daily Goal Cards Row */}
        {gamificationState && (
          <View style={styles.gamificationRow}>
            <StreakCard
              streak={gamificationState.streak}
              weeklyActivity={getWeeklyActivityData(gamificationState)}
            />
            <DailyGoalCard
              dailyGoal={gamificationState.dailyGoal}
              onPress={() => router.push('/daily-goals')}
            />
          </View>
        )}

        {/* Achievements Quick Banner */}
        {gamificationState && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push('/achievements')}
            style={styles.achievementsBanner}
          >
            <View style={styles.achievementsBannerLeft}>
              <View style={styles.achievementsIconWrap}>
                <Trophy size={18} color="#22D3EE" />
              </View>
              <View>
                <Text style={styles.achievementsBannerTitle}>Badges & Achievements</Text>
                <Text style={styles.achievementsBannerSub}>
                  {Object.values(gamificationState.achievements || {}).filter(a => a.unlocked).length} badges unlocked • View all
                </Text>
              </View>
            </View>
            <ChevronRight size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}

        {/* Main Score Card */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.scoreCard}
        >
          <View style={styles.scoreCardInner}>
            <View style={styles.scoreLeft}>
              <Text style={styles.scoreLabel}>Overall Skill Score</Text>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreValue}>{userData.overallScore}</Text>
                <Text style={styles.scoreMax}>/100</Text>
              </View>
              <View style={styles.levelBadge}>
                <TrendingUp size={14} color={Colors.primary} />
                <Text style={styles.levelText}>{userData.skillLevel}</Text>
              </View>
              <Text style={styles.encouragement}>
                Great progress! Keep it up! 🚀
              </Text>
            </View>
            <View style={styles.scoreRight}>
              <View style={styles.circularProgress}>
                <Text style={styles.circularText}>{userData.overallScore}%</Text>
              </View>
            </View>
          </View>
          <ProgressBar
            progress={userData.overallScore}
            height={6}
            color={Colors.primary}
            backgroundColor="rgba(139, 92, 246, 0.2)"
            style={{ marginTop: Spacing.md }}
          />
        </LinearGradient>

        {/* Statistics */}
        <View style={styles.statsRow}>
          <StatCard
            icon={<CheckCircle size={20} color={Colors.primary} />}
            value={userData.totalAssessments}
            label="Completed"
            color={Colors.primary}
          />
          <View style={{ width: Spacing.sm }} />
          <StatCard
            icon={<BookOpen size={20} color={Colors.secondary} />}
            value={userData.skillsExplored}
            label="Skills"
            color={Colors.secondary}
          />
          <View style={{ width: Spacing.sm }} />
          <StatCard
            icon={<Flame size={20} color="#F59E0B" />}
            value={`${userData.learningStreak}d`}
            label="Streak"
            color="#F59E0B"
          />
        </View>

        {/* Continue Learning */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Continue Learning</Text>
          <Card>
            <View style={styles.continueHeader}>
              <View style={styles.continueIconWrap}>
                <BookOpen size={22} color={Colors.primary} />
              </View>
              <View style={styles.continueInfo}>
                <Text style={styles.continueTitle}>
                  {userData.currentCourse.title}
                </Text>
                <Text style={styles.continueCategory}>
                  {userData.currentCourse.category} • {userData.currentCourse.completedLessons}/{userData.currentCourse.totalLessons} lessons
                </Text>
              </View>
            </View>
            <ProgressBar
              progress={userData.currentCourse.progress}
              height={6}
              color={Colors.primary}
              showLabel
              label="Progress"
              style={{ marginTop: Spacing.md }}
            />
            <TouchableOpacity
              style={styles.continueButton}
              activeOpacity={0.85}
              onPress={() => router.push('/learning-paths/lp1')}
            >
              <LinearGradient
                colors={Colors.primaryGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.continueButtonInner}
              >
                <Text style={styles.continueButtonText}>Continue Learning</Text>
                <ArrowRight size={16} color={Colors.text} />
              </LinearGradient>
            </TouchableOpacity>
          </Card>
        </View>

        {/* Recommended Learning Paths */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended Learning Paths</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/learning-paths')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recommendedScroll}
          >
            {learningPaths.map((lp) => (
              <LearningPathCard key={lp.id} path={lp} variant="horizontal" />
            ))}
          </ScrollView>
        </View>

        {/* Recommended Assessments */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended Assessments</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/assessments')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recommendedScroll}
          >
            {recommendedAssessments.map((assessment) => (
              <SkillCard
                key={assessment.id}
                skill={assessment}
                variant="recommended"
                onPress={() => router.push(`/assessment/${assessment.id}`)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/progress')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {recentActivities.slice(0, 3).map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
        </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  avatarText: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  // Score Card
  scoreCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    marginBottom: Spacing.base,
  },
  scoreCardInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreLeft: {
    flex: 1,
  },
  scoreLabel: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreValue: {
    fontSize: Typography.sizes['5xl'],
    fontWeight: Typography.weights.extrabold,
    color: Colors.text,
  },
  scoreMax: {
    fontSize: Typography.sizes.lg,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
    gap: 6,
  },
  levelText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.primary,
  },
  encouragement: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  scoreRight: {
    marginLeft: Spacing.base,
  },
  circularProgress: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
  },
  circularText: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  // Statistics
  statsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  // Sections
  section: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: Typography.sizes.md,
    color: Colors.primary,
    fontWeight: Typography.weights.medium,
    marginBottom: Spacing.md,
  },
  // Continue Learning
  continueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  continueIconWrap: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  continueTitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  continueCategory: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  continueButton: {
    marginTop: Spacing.base,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  continueButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: 8,
  },
  continueButtonText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  // Recommended
  recommendedScroll: {
    paddingRight: Spacing.lg,
  },
  gamificationRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  achievementsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.25)',
    marginBottom: Spacing.md,
  },
  achievementsBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  achievementsIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementsBannerTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  achievementsBannerSub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
