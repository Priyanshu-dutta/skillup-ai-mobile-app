import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Colors from '../../../constants/colors';
import Typography from '../../../constants/typography';
import { BorderRadius, Spacing } from '../../../constants/typography';

export default function AssessmentResultScreen() {
  const { id, data } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const submission = data ? JSON.parse(data) : {};

  const handleReturnHome = () => {
    router.replace('/'); // Assuming home is root tab layout
  };

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]} contentContainerStyle={styles.content}>
      <Card style={styles.heroCard}>
        <Text style={styles.title}>Assessment Submitted</Text>
        <Text style={styles.sub}>"{submission.assessmentTitle}"</Text>
        <Text style={styles.info}>Total Questions: {submission.totalQuestions}</Text>
        <Text style={styles.info}>Answered: {submission.answeredCount}</Text>
        <Text style={styles.info}>Unanswered: {submission.unansweredCount}</Text>
        <Text style={styles.info}>Marked for Review: {submission.markedCount}</Text>
        <Text style={styles.info}>Time Taken: {Math.floor(submission.timeTaken / 60)}m {submission.timeTaken % 60}s</Text>
        <Text style={styles.info}>Auto‑submitted: {submission.autoSubmitted ? 'Yes' : 'No'}</Text>
      </Card>
      <Button title="Return Home" onPress={handleReturnHome} size="lg" style={styles.button} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing['3xl'] },
  heroCard: { alignItems: 'center', padding: Spacing.xl, marginBottom: Spacing.lg },
  title: { fontSize: Typography.sizes.xl, fontWeight: Typography.weights.bold, color: Colors.text, marginBottom: Spacing.sm },
  sub: { fontSize: Typography.sizes.lg, color: Colors.textSecondary, marginBottom: Spacing.md },
  info: { fontSize: Typography.sizes.md, color: Colors.textSecondary, marginBottom: Spacing.xs },
  button: { marginTop: Spacing.lg },
});
