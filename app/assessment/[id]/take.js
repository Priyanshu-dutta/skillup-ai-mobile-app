import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as LucideIcons from 'lucide-react-native';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Colors from '../../../constants/colors';
import Typography from '../../../constants/typography';
import { BorderRadius, Spacing } from '../../../constants/typography';
import { assessments } from '../../../data/assessments';
import { questions as allQuestions } from '../../../data/questions';

export default function AssessmentTakeScreen() {
  const { id } = useLocalSearchParams(); // assessment id
  const insets = useSafeAreaInsets();
  const assessment = assessments.find((a) => a.id === id) || assessments[0];
  const assessmentQuestions = allQuestions.filter((q) => q.assessmentId === assessment.id);

  const total = assessmentQuestions.length;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // {questionId: selectedOptionIndex}
  const [marked, setMarked] = useState({}); // {questionId: true}
  const [remainingSec, setRemainingSec] = useState(() => {
    // parse duration like "25 min"
    const m = parseInt(assessment.duration);
    return m * 60;
  });
  const timerRef = useRef(null);

  // TIMER EFFECT
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setRemainingSec((sec) => {
        if (sec <= 1) {
          clearInterval(timerRef.current);
          autoSubmit();
          return 0;
        }
        return sec - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentQuestion = assessmentQuestions[currentIdx];

  const selectOption = (optionIdx) => {
    setAnswers({ ...answers, [currentQuestion.id]: optionIdx });
  };

  const toggleMark = () => {
    setMarked({ ...marked, [currentQuestion.id]: !marked[currentQuestion.id] });
  };

  const goPrev = () => {
    if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
  };
  const goNext = () => {
    if (currentIdx < total - 1) setCurrentIdx(currentIdx + 1);
  };

  const unansweredCount = () => total - Object.keys(answers).length;

  const confirmSubmit = (auto = false) => {
    const unanswered = unansweredCount();
    const message = auto
      ? 'Time is up! Your assessment will be submitted automatically.'
      : unanswered > 0
      ? `You have ${unanswered} unanswered questions. Are you sure you want to submit?`
      : 'Are you sure you want to submit your assessment?';
    Alert.alert('Submit Assessment', message, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Submit',
        onPress: () => finishSubmit(auto),
        style: 'destructive',
      },
    ]);
  };

  const finishSubmit = (auto) => {
    clearInterval(timerRef.current);
    const submission = {
      assessmentId: assessment.id,
      assessmentTitle: assessment.title,
      answers,
      markedForReview: Object.keys(marked).filter((qid) => marked[qid]),
      totalQuestions: total,
      answeredCount: Object.keys(answers).length,
      unansweredCount: unansweredCount(),
      markedCount: Object.keys(marked).filter((qid) => marked[qid]).length,
      duration: parseInt(assessment.duration), // minutes
      timeTaken: parseInt(assessment.duration) * 60 - remainingSec,
      remainingTime: remainingSec,
      timestamp: new Date().toISOString(),
      autoSubmitted: auto,
    };
    // Pass via route params (stringified)
    router.push({ pathname: `/assessment/${assessment.id}/result`, params: { data: JSON.stringify(submission) } });
  };

  const autoSubmit = () => {
    confirmSubmit(true);
  };

  const exitAssessment = () => {
    Alert.alert('Exit Assessment', 'Your assessment is in progress. Are you sure you want to exit?', [
      { text: 'Continue Assessment', style: 'cancel' },
      {
        text: 'Exit',
        onPress: () => {
          clearInterval(timerRef.current);
          router.back();
        },
        style: 'destructive',
      },
    ]);
  };

  // Progress bar width percentage
  const progressPercent = ((currentIdx + 1) / total) * 100;

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={exitAssessment} style={styles.exitBtn}>
          <LucideIcons.X size={20} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{assessment.title}</Text>
        <Text style={styles.timer}>{formatTime(remainingSec)}</Text>
      </View>
      {/* Progress Bar */}
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.questionCounter}>Question {currentIdx + 1} of {total}</Text>
        <Card style={styles.questionCard}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
          {currentQuestion.options.map((opt, idx) => {
            const selected = answers[currentQuestion.id] === idx;
            const letter = String.fromCharCode(65 + idx);
            return (
              <TouchableOpacity
                key={idx}
                style={[styles.optionBtn, selected && styles.optionSelected]}
                onPress={() => selectOption(idx)}
              >
                <View style={[styles.optionLetterCircle, selected && styles.optionLetterCircleSelected]}>
                  <Text style={[styles.optionLetterText, selected && styles.optionLetterTextSelected]}>
                    {letter}
                  </Text>
                </View>
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {opt}
                </Text>
              </TouchableOpacity>
            );
          })}
        </Card>
        <View style={styles.actionRow}>
          <Button title={marked[currentQuestion.id] ? 'Unmark Review' : 'Mark for Review'} onPress={toggleMark} size="sm" />
        </View>
        {/* Navigation Buttons */}
        <View style={styles.navRow}>
          <Button title="Previous" onPress={goPrev} disabled={currentIdx === 0} size="sm" />
          {currentIdx < total - 1 ? (
            <Button title="Next" onPress={goNext} disabled={currentIdx === total - 1} size="sm" />
          ) : (
            <Button title="Submit" onPress={() => confirmSubmit(false)} size="sm" />
          )}
        </View>
        {/* Question Grid Navigator */}
        <View style={styles.gridContainer}>
          <Text style={styles.gridTitle}>Jump to Question</Text>
          <View style={styles.grid}>
            {assessmentQuestions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              const isMarked = marked[q.id];
              let bg = Colors.card;
              if (isCurrent) bg = Colors.primary;
              else if (isMarked) bg = '#F59E0B'; // orange for review
              else if (isAnswered) bg = '#8B5CF6'; // purple answered
              else bg = '#1B2440'; // default neutral
              return (
                <TouchableOpacity
                  key={q.id}
                  style={[styles.gridItem, { backgroundColor: bg }]}
                  onPress={() => setCurrentIdx(idx)}
                >
                  <Text style={styles.gridItemText}>{idx + 1}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.gridSummary}>
            <Text style={styles.summaryText}>Total: {total} | Answered: {Object.keys(answers).length} | Unanswered: {unansweredCount()} | Review: {Object.keys(marked).filter((k) => marked[k]).length}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  exitBtn: { padding: 4 },
  headerTitle: { color: Colors.text, fontSize: Typography.sizes.lg, fontWeight: Typography.weights.semibold },
  timer: { color: Colors.textSecondary, fontSize: Typography.sizes.md },
  progressBarBackground: { height: 4, backgroundColor: '#1B2440', marginHorizontal: Spacing.lg, borderRadius: 2 },
  progressBarFill: { height: 4, backgroundColor: Colors.primary, borderRadius: 2 },
  content: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing['3xl'] },
  questionCounter: { color: Colors.textSecondary, marginBottom: Spacing.sm, fontSize: Typography.sizes.md },
  questionCard: { padding: Spacing.md, marginBottom: Spacing.sm },
  questionText: { color: Colors.text, marginBottom: Spacing.md, fontSize: Typography.sizes.base, fontWeight: Typography.weights.semibold, lineHeight: 22 },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  optionSelected: {
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderColor: Colors.primary,
  },
  optionLetterCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionLetterCircleSelected: {
    backgroundColor: Colors.primary,
  },
  optionLetterText: {
    fontSize: 12,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
  },
  optionLetterTextSelected: {
    color: '#FFFFFF',
  },
  optionText: {
    flex: 1,
    color: Colors.text,
    fontSize: Typography.sizes.sm,
  },
  optionTextSelected: {
    color: '#FFFFFF',
    fontWeight: Typography.weights.semibold,
  },
  actionRow: { marginVertical: Spacing.md, alignItems: 'center' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.lg },
  gridContainer: { marginTop: Spacing.lg },
  gridTitle: { color: Colors.text, marginBottom: Spacing.sm, fontSize: Typography.sizes.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  gridItem: { width: 30, height: 30, borderRadius: BorderRadius.sm, justifyContent: 'center', alignItems: 'center', margin: 2 },
  gridItemText: { color: Colors.text, fontSize: Typography.sizes.sm },
  gridSummary: { marginTop: Spacing.sm },
  summaryText: { color: Colors.textSecondary, fontSize: Typography.sizes.sm },
});
