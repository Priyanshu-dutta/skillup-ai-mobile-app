// app/learning-paths/[id]/module/[moduleId]/index.js
import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  HelpCircle,
  ChevronRight,
} from 'lucide-react-native';
import { learningContent } from '../../../../data/learningContent';
import { loadProgress } from '../../../../utils/learningProgress';
import Card from '../../../../components/Card';
import Colors from '../../../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../../../constants/typography';

export default function ModuleScreen() {
  const { id, moduleId } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [completedLessonIds, setCompletedLessonIds] = useState([]);
  const [selectedPracticeAnswers, setSelectedPracticeAnswers] = useState({});
  const [practiceSubmitted, setPracticeSubmitted] = useState({});

  const pathData = useMemo(() => learningContent[id], [id]);
  const currentModule = useMemo(
    () => pathData?.modules?.find((m) => m.id === moduleId),
    [pathData, moduleId]
  );

  useEffect(() => {
    const fetchProgress = async () => {
      const allProgress = await loadProgress();
      const pathEntry = allProgress.find((p) => p.id === id);
      const modLessons = pathEntry?.completedLessons?.[moduleId] || [];
      setCompletedLessonIds(modLessons);
    };
    fetchProgress();
  }, [id, moduleId]);

  if (!currentModule) {
    return (
      <SafeAreaView style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Module Not Found</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const lessons = currentModule.lessons || [];
  const practiceItems = currentModule.practice || [];

  const handleOpenLesson = (lessonId) => {
    router.push({
      pathname: `/learning-paths/${id}/module/${moduleId}/lesson/${lessonId}`,
    });
  };

  const handleSelectPracticeOption = (questionId, optIndex) => {
    if (practiceSubmitted[questionId]) return;
    setSelectedPracticeAnswers({
      ...selectedPracticeAnswers,
      [questionId]: optIndex,
    });
  };

  const handleSubmitPractice = (question) => {
    const selected = selectedPracticeAnswers[question.id];
    if (selected === undefined) {
      Alert.alert('Selection Required', 'Please select an option before submitting.');
      return;
    }
    setPracticeSubmitted({
      ...practiceSubmitted,
      [question.id]: true,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Navigation Header */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>
          {currentModule.title}
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Module Header Card */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.badgeRow}>
            <View style={styles.durationBadge}>
              <Clock size={12} color="#22D3EE" />
              <Text style={styles.durationText}>{currentModule.estimatedDuration}</Text>
            </View>
            <View style={styles.bonusBadge}>
              <Sparkles size={12} color="#F59E0B" />
              <Text style={styles.bonusText}>+50 XP Module Bonus</Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>{currentModule.title}</Text>
          <Text style={styles.heroDesc}>{currentModule.description}</Text>

          {/* Objectives */}
          {currentModule.objectives && currentModule.objectives.length > 0 && (
            <View style={styles.objectivesBox}>
              <Text style={styles.objectivesTitle}>Module Objectives</Text>
              {currentModule.objectives.map((obj, i) => (
                <Text key={i} style={styles.objectiveItem}>
                  • {obj}
                </Text>
              ))}
            </View>
          )}
        </LinearGradient>

        {/* Lessons List Header */}
        <Text style={styles.sectionTitle}>
          Lessons ({lessons.length})
        </Text>

        {lessons.map((lesson, idx) => {
          const isDone = completedLessonIds.includes(lesson.id);
          return (
            <TouchableOpacity
              key={lesson.id}
              activeOpacity={0.85}
              onPress={() => handleOpenLesson(lesson.id)}
            >
              <Card style={[styles.lessonCard, isDone && styles.lessonCardDone]}>
                <View style={styles.lessonHeader}>
                  <View
                    style={[
                      styles.lessonIndexCircle,
                      isDone && styles.lessonIndexCircleDone,
                    ]}
                  >
                    {isDone ? (
                      <CheckCircle2 size={18} color="#10B981" />
                    ) : (
                      <Text style={styles.lessonIndexText}>{idx + 1}</Text>
                    )}
                  </View>
                  <View style={styles.lessonInfo}>
                    <Text style={styles.lessonTitle}>{lesson.title}</Text>
                    <Text style={styles.lessonIntro} numberOfLines={1}>
                      {lesson.introduction}
                    </Text>
                  </View>
                  <ChevronRight size={18} color={Colors.textSecondary} />
                </View>
              </Card>
            </TouchableOpacity>
          );
        })}

        {/* Practice Activities Section */}
        {practiceItems.length > 0 && (
          <View style={styles.practiceSection}>
            <View style={styles.practiceHeaderRow}>
              <HelpCircle size={18} color="#22D3EE" />
              <Text style={styles.sectionTitle}>Knowledge Check & Practice</Text>
            </View>

            {practiceItems.map((q) => {
              const selectedIdx = selectedPracticeAnswers[q.id];
              const isSub = practiceSubmitted[q.id];
              const isCorrect = selectedIdx === q.correctAnswer;

              return (
                <Card key={q.id} style={styles.practiceCard}>
                  <Text style={styles.practiceQuestion}>{q.question}</Text>
                  <View style={styles.optionsWrap}>
                    {q.options.map((opt, optIndex) => {
                      const isOptionSelected = selectedIdx === optIndex;
                      let optionStyle = styles.practiceOption;
                      if (isOptionSelected) {
                        optionStyle = [styles.practiceOption, styles.practiceOptionSelected];
                      }
                      if (isSub) {
                        if (optIndex === q.correctAnswer) {
                          optionStyle = [styles.practiceOption, styles.practiceOptionCorrect];
                        } else if (isOptionSelected) {
                          optionStyle = [styles.practiceOption, styles.practiceOptionWrong];
                        }
                      }

                      return (
                        <TouchableOpacity
                          key={optIndex}
                          style={optionStyle}
                          disabled={isSub}
                          onPress={() => handleSelectPracticeOption(q.id, optIndex)}
                        >
                          <Text style={styles.optionText}>{opt}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {!isSub ? (
                    <TouchableOpacity
                      style={styles.submitPracticeBtn}
                      onPress={() => handleSubmitPractice(q)}
                    >
                      <Text style={styles.submitPracticeText}>Submit Answer</Text>
                    </TouchableOpacity>
                  ) : (
                    <View
                      style={[
                        styles.feedbackBox,
                        isCorrect ? styles.feedbackBoxCorrect : styles.feedbackBoxWrong,
                      ]}
                    >
                      <Text
                        style={[
                          styles.feedbackTitle,
                          isCorrect ? styles.feedbackTitleCorrect : styles.feedbackTitleWrong,
                        ]}
                      >
                        {isCorrect ? 'Correct! 🎉' : 'Incorrect'}
                      </Text>
                      <Text style={styles.feedbackExplanation}>{q.explanation}</Text>
                    </View>
                  )}
                </Card>
              );
            })}
          </View>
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
  errorText: {
    color: Colors.text,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    marginBottom: Spacing.md,
  },
  backBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: BorderRadius.md,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: Typography.weights.semibold,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconBtn: {
    padding: Spacing.xs,
  },
  navTitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    maxWidth: 240,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  heroCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    marginBottom: Spacing.lg,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  durationText: {
    color: '#22D3EE',
    fontSize: 10,
    fontWeight: Typography.weights.semibold,
  },
  bonusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  bonusText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: Typography.weights.bold,
  },
  heroTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  heroDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: Spacing.sm,
  },
  objectivesBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.xs,
  },
  objectivesTitle: {
    fontSize: 11,
    fontWeight: Typography.weights.bold,
    color: '#A78BFA',
    marginBottom: 4,
  },
  objectiveItem: {
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  lessonCard: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  lessonCardDone: {
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  lessonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  lessonIndexCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonIndexCircleDone: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  lessonIndexText: {
    fontSize: 12,
    fontWeight: Typography.weights.bold,
    color: '#A78BFA',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  lessonIntro: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 2,
  },
  practiceSection: {
    marginTop: Spacing.lg,
  },
  practiceHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.xs,
  },
  practiceCard: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.2)',
  },
  practiceQuestion: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  optionsWrap: {
    gap: Spacing.xs,
  },
  practiceOption: {
    padding: 10,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  practiceOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
  },
  practiceOptionCorrect: {
    borderColor: '#10B981',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  practiceOptionWrong: {
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  optionText: {
    fontSize: Typography.sizes.xs,
    color: Colors.text,
  },
  submitPracticeBtn: {
    marginTop: Spacing.sm,
    backgroundColor: Colors.primary,
    paddingVertical: 8,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  submitPracticeText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
  feedbackBox: {
    marginTop: Spacing.sm,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  feedbackBoxCorrect: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: '#10B981',
  },
  feedbackBoxWrong: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: '#EF4444',
  },
  feedbackTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    marginBottom: 2,
  },
  feedbackTitleCorrect: {
    color: '#10B981',
  },
  feedbackTitleWrong: {
    color: '#EF4444',
  },
  feedbackExplanation: {
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
});
