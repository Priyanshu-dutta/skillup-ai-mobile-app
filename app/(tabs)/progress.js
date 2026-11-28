import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Trophy, Target, TrendingUp, Flame, CheckCircle, BarChart3,
} from 'lucide-react-native';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import ProgressBar from '../../components/ProgressBar';
import WeeklyChart from '../../components/WeeklyChart';
import ActivityItem from '../../components/ActivityItem';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { Spacing, BorderRadius } from '../../constants/typography';
import { userData } from '../../data/user';
import { weeklyProgress, skillsPerformance, recentActivities } from '../../data/activities';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Your Progress</Text>
          <Text style={styles.subtitle}>
            Track your learning journey
          </Text>
        </View>

        {/* Overall Score */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.overallCard}
        >
          <View style={styles.overallHeader}>
            <Trophy size={24} color={Colors.primary} />
            <Text style={styles.overallLabel}>Overall Score</Text>
          </View>
          <View style={styles.overallScoreRow}>
            <Text style={styles.overallScore}>{userData.overallScore}</Text>
            <Text style={styles.overallMax}>/100</Text>
          </View>
          <ProgressBar
            progress={userData.overallScore}
            height={8}
            color={Colors.primary}
            backgroundColor="rgba(139, 92, 246, 0.2)"
          />
        </LinearGradient>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard
            icon={<CheckCircle size={18} color={Colors.primary} />}
            value={userData.totalAssessments}
            label="Completed"
            color={Colors.primary}
          />
          <View style={{ width: Spacing.sm }} />
          <StatCard
            icon={<Target size={18} color={Colors.secondary} />}
            value={`${userData.averageScore}%`}
            label="Avg Score"
            color={Colors.secondary}
          />
          <View style={{ width: Spacing.sm }} />
          <StatCard
            icon={<Flame size={18} color="#F59E0B" />}
            value={`${userData.learningStreak}d`}
            label="Streak"
            color="#F59E0B"
          />
        </View>

        {/* Weekly Progress Chart */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <BarChart3 size={20} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Weekly Progress</Text>
          </View>
          <WeeklyChart data={weeklyProgress} />
        </View>

        {/* Skills Performance */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TrendingUp size={20} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Skills Performance</Text>
          </View>
          <Card>
            {skillsPerformance.map((skill, index) => (
              <View
                key={index}
                style={[
                  styles.skillRow,
                  index < skillsPerformance.length - 1 && styles.skillBorder,
                ]}
              >
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{skill.skill}</Text>
                  <Text style={[styles.skillScore, { color: skill.color }]}>
                    {skill.score}%
                  </Text>
                </View>
                <ProgressBar
                  progress={skill.score}
                  height={6}
                  color={skill.color}
                  style={{ marginTop: Spacing.sm }}
                />
              </View>
            ))}
          </Card>
        </View>

        {/* Recent Assessment History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitleFull}>Recent Assessment History</Text>
          {recentActivities.map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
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
  header: {
    paddingVertical: Spacing.base,
  },
  title: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  // Overall Score
  overallCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    marginBottom: Spacing.base,
  },
  overallHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  overallLabel: {
    fontSize: Typography.sizes.base,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  overallScoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.md,
  },
  overallScore: {
    fontSize: Typography.sizes['4xl'],
    fontWeight: Typography.weights.extrabold,
    color: Colors.text,
  },
  overallMax: {
    fontSize: Typography.sizes.lg,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  // Stats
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
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  sectionTitleFull: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  // Skills
  skillRow: {
    paddingVertical: Spacing.md,
  },
  skillBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skillName: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
  },
  skillScore: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
  },
});
