// app/assessment/[id]/result.js
// Complete assessment results with scoring, analytics, recommendations, and actions

import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Colors from '../../../constants/colors';
import Typography from '../../../constants/typography';
import { BorderRadius, Spacing } from '../../../constants/typography';
import { calculateScore } from '../../utils/assessmentScoring';
import { addEntry } from '../../utils/assessmentHistory';

export default function AssessmentResultScreen() {
  const { id, data } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const raw = data ? JSON.parse(data) : {};

  const result = calculateScore({
    assessmentId: raw.assessmentId,
    answers: raw.answers || {},
    marked: raw.markedForReview ? raw.markedForReview.reduce((acc, qid) => ({ ...acc, [qid]: true }), {}) : {},
    duration: raw.duration || 0,
    remainingSec: raw.remainingTime ?? 0,
  });

  // Persist result to history (once per submission)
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
