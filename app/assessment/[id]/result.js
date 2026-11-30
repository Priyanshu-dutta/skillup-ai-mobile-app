// app/assessment/[id]/result.js
// Complete assessment results with scoring, analytics, recommendations, and actions

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sparkles, Trophy, Award, Zap } from 'lucide-react-native';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Colors from '../../../constants/colors';
import Typography from '../../../constants/typography';
import { BorderRadius, Spacing } from '../../../constants/typography';
import { calculateScore } from '../../../utils/assessmentScoring';
import { addEntry } from '../../../utils/assessmentHistory';
import { awardAssessmentXP } from '../../../utils/gamification';
import CelebrationModal from '../../../components/gamification/CelebrationModal';

export default function AssessmentResultScreen() {
  const { id, data } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const raw = data ? JSON.parse(data) : {};
  const [xpReward, setXpReward] = useState(null);
  const [celebration, setCelebration] = useState({
    visible: false,
    title: '',
    subtitle: '',
    xp: 0,
    icon: 'Trophy',
  });

  const result = calculateScore({
    assessmentId: raw.assessmentId,
    answers: raw.answers || {},
    marked: raw.markedForReview ? raw.markedForReview.reduce((acc, qid) => ({ ...acc, [qid]: true }), {}) : {},
    duration: raw.duration || 0,
    remainingSec: raw.remainingTime ?? 0,
  });

  // Persist result to history (once per submission) and award gamification XP
  useEffect(() => {
    const save = async () => {
      const entry = {
        id: Date.now().toString(),
        assessmentId: raw.assessmentId,
        title: raw.assessmentTitle,
        ...result,
        timestamp: raw.timestamp,
      };
      await addEntry(entry);

      if (raw.assessmentId) {
        const reward = await awardAssessmentXP(
          raw.assessmentId,
          result.percentage,
          raw.timestamp || entry.id
        );
        setXpReward(reward);

        if (reward.leveledUp) {
          setCelebration({
            visible: true,
            title: 'Level Up!',
            subtitle: `Incredible! You reached Level ${reward.newLevel}: ${reward.newLevelTitle}!`,
            xp: reward.totalAdded,
            icon: 'Award',
          });
        } else if (reward.unlockedAchievements && reward.unlockedAchievements.length > 0) {
          const ach = reward.unlockedAchievements[0];
          setCelebration({
            visible: true,
            title: 'Achievement Unlocked!',
            subtitle: `You unlocked "${ach.title}"! ${ach.description}`,
            xp: reward.totalAdded,
            icon: 'Trophy',
          });
        }
      }
    };
    save();
  }, []);

  const performanceLabel = () => {
    const p = result.percentage;
    if (p >= 90) return 'Outstanding';
    if (p >= 80) return 'Excellent';
    if (p >= 70) return 'Very Good';
    if (p >= 60) return 'Good';
    if (p >= 40) return 'Needs Improvement';
    return 'Keep Practicing';
  };

  const generateRecommendation = () => {
    const p = result.percentage;
    if (p >= 85) {
      return 'Great work! Consider tackling a more advanced assessment to further challenge yourself.';
    }
    if (p >= 65) {
      return 'Good effort. Review the topics where you scored lower and try similar assessments to improve.';
    }
    return "Don't be discouraged. Focus on fundamentals and practice weaker areas with beginner‑level assessments.";
  };

  const handleRetake = () => {
    router.replace({ pathname: `/assessment/${id}/take` });
  };

  const handleReview = () => {
    router.push({ pathname: `/assessment/${id}/review`, params: { data: JSON.stringify(raw) } });
  };

  const handleReturnHome = () => {
    router.replace('/');
  };

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]} contentContainerStyle={styles.content}>
      {/* Header */}
      <Card style={styles.headerCard}>
        <Text style={styles.headerTitle}>Assessment Completed</Text>
        <Text style={styles.assessmentTitle}>{raw.assessmentTitle}</Text>
        <Text style={styles.date}>{new Date(raw.timestamp).toLocaleString()}</Text>
        <Text style={styles.congrats}>Great job! {performanceLabel()}</Text>
      </Card>

      {/* Score Circle */}
      <Card style={styles.scoreCard}>
        <Text style={styles.percentage}>{result.percentage}%</Text>
        <Text style={styles.scoreLabel}>Score</Text>
        <Text style={styles.marks}> {result.marksObtained} / {result.totalMarks} marks </Text>
      </Card>

      {/* Gamification XP Earned Card */}
      {xpReward && (
        <Card style={styles.xpRewardCard}>
          <View style={styles.xpRewardTop}>
            <View style={styles.xpRewardLeft}>
              <View style={styles.xpRewardIconCircle}>
                <Sparkles size={22} color="#22D3EE" />
              </View>
              <View>
                <Text style={styles.xpRewardTitle}>
                  +{xpReward.totalAdded} XP Awarded!
                </Text>
                <Text style={styles.xpRewardSubtitle}>
                  {xpReward.alreadyAwarded
                    ? 'Assessment already awarded XP previously'
                    : 'Added to your total player XP'}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/gamification-stats')}
              style={styles.viewRankBtn}
            >
              <Text style={styles.viewRankText}>Rank</Text>
            </TouchableOpacity>
          </View>
          {xpReward.breakdown && xpReward.breakdown.length > 0 && (
            <View style={styles.xpBreakdownList}>
              {xpReward.breakdown.map((item, idx) => (
                <View key={idx} style={styles.xpBreakdownRow}>
                  <Text style={styles.xpBreakdownItemTitle}>• {item.title}</Text>
                  <Text style={styles.xpBreakdownItemXP}>+{item.xp} XP</Text>
                </View>
              ))}
            </View>
          )}
        </Card>
      )}

      {/* Statistics */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{result.correctAnswers}</Text>
          <Text style={styles.statLabel}>Correct</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{result.incorrectAnswers}</Text>
          <Text style={styles.statLabel}>Incorrect</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{result.unansweredQuestions}</Text>
          <Text style={styles.statLabel}>Unanswered</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{result.accuracy.toFixed(1)}%</Text>
          <Text style={styles.statLabel}>Accuracy</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{Math.floor(result.timeTakenSec / 60)}m {result.timeTakenSec % 60}s</Text>
          <Text style={styles.statLabel}>Time Taken</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{result.markedForReviewCount}</Text>
          <Text style={styles.statLabel}>Marked for Review</Text>
        </Card>
      </View>

      {/* Skill Breakdown */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skill Performance</Text>
        {result.skillPerformance.map((skill, idx) => (
          <Card key={idx} style={styles.skillCard}>
            <View style={styles.skillHeader}>
              <Text style={styles.skillName}>{skill.name}</Text>
              <Text style={styles.skillPercent}>{skill.percentage.toFixed(1)}%</Text>
            </View>
            <View style={styles.progressBackground}>
              <View style={[styles.progressFill, { width: `${skill.percentage}%` }]} />
            </View>
          </Card>
        ))}
      </View>

      {/* Recommendation */}
      <Card style={styles.recCard}>
        <Text style={styles.recTitle}>Personalized Recommendation</Text>
        <Text style={styles.recText}>{generateRecommendation()}</Text>
      </Card>

      {/* Actions */}
      <View style={styles.actions}>
        <Button title="Review Questions" onPress={handleReview} size="lg" style={styles.actionBtn} />
        <Button title="Retake Assessment" onPress={handleRetake} size="lg" style={styles.actionBtn} />
        <Button title="Return Home" onPress={handleReturnHome} size="lg" style={styles.actionBtn} />
      </View>

      <CelebrationModal
        visible={celebration.visible}
        onClose={() => setCelebration({ ...celebration, visible: false })}
        title={celebration.title}
        subtitle={celebration.subtitle}
        xpEarned={celebration.xp}
        iconName={celebration.icon}
        onAction={() => router.push('/achievements')}
        actionText="View Achievements"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing['3xl'] },
  headerCard: { padding: Spacing.lg, alignItems: 'center', marginBottom: Spacing.md },
  headerTitle: { fontSize: Typography.sizes.lg, color: Colors.text, fontWeight: Typography.weights.bold },
  assessmentTitle: { fontSize: Typography.sizes.md, color: Colors.textSecondary, marginTop: Spacing.xs },
  date: { fontSize: Typography.sizes.sm, color: Colors.textSecondary, marginTop: Spacing.xs },
  congrats: { fontSize: Typography.sizes.md, color: Colors.primary, marginTop: Spacing.sm },
  scoreCard: { padding: Spacing.lg, alignItems: 'center', marginBottom: Spacing.md },
  percentage: { fontSize: 48, color: Colors.primary, fontWeight: Typography.weights.bold },
  scoreLabel: { fontSize: Typography.sizes.lg, color: Colors.textSecondary },
  marks: { fontSize: Typography.sizes.md, color: Colors.textSecondary, marginTop: Spacing.xs },
  xpRewardCard: {
    padding: Spacing.md,
    borderWidth: 1.5,
    borderColor: 'rgba(34, 211, 238, 0.4)',
    backgroundColor: 'rgba(30, 17, 69, 0.5)',
    marginBottom: Spacing.md,
  },
  xpRewardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  xpRewardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  xpRewardIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  xpRewardTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: '#22D3EE',
  },
  xpRewardSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  viewRankBtn: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  viewRankText: {
    fontSize: Typography.sizes.xs,
    color: '#8B5CF6',
    fontWeight: Typography.weights.semibold,
  },
  xpBreakdownList: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  xpBreakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  xpBreakdownItemTitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  xpBreakdownItemXP: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: '#22D3EE',
  },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: Spacing.lg },
  statCard: { width: '48%', padding: Spacing.md, marginBottom: Spacing.sm },
  statValue: { fontSize: Typography.sizes.lg, color: Colors.text, fontWeight: Typography.weights.semibold, textAlign: 'center' },
  statLabel: { fontSize: Typography.sizes.sm, color: Colors.textSecondary, textAlign: 'center' },
  section: { marginBottom: Spacing.lg },
  sectionTitle: { fontSize: Typography.sizes.lg, color: Colors.text, marginBottom: Spacing.sm },
  skillCard: { padding: Spacing.md, marginBottom: Spacing.sm },
  skillHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.xs },
  skillName: { fontSize: Typography.sizes.md, color: Colors.text },
  skillPercent: { fontSize: Typography.sizes.sm, color: Colors.textSecondary },
  progressBackground: { height: 6, backgroundColor: Colors.cardSecondary, borderRadius: BorderRadius.sm },
  progressFill: { height: 6, backgroundColor: Colors.primary, borderRadius: BorderRadius.sm },
  recCard: { padding: Spacing.lg, marginBottom: Spacing.lg },
  recTitle: { fontSize: Typography.sizes.lg, color: Colors.text, marginBottom: Spacing.xs },
  recText: { fontSize: Typography.sizes.md, color: Colors.textSecondary },
  actions: { marginTop: Spacing.lg },
  actionBtn: { marginBottom: Spacing.sm },
});
