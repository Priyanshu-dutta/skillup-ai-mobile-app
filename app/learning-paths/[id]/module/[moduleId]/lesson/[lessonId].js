// app/learning-paths/[id]/module/[moduleId]/lesson/[lessonId].js
import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  Code,
  Lightbulb,
} from 'lucide-react-native';
import { learningContent } from '../../../../../../data/learningContent';
import { markLessonCompleted, loadProgress } from '../../../../../../utils/learningProgress';
import { awardLessonXP } from '../../../../../../utils/gamification';
import CelebrationModal from '../../../../../../components/gamification/CelebrationModal';
import Card from '../../../../../../components/Card';
import Colors from '../../../../../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../../../../../constants/typography';

export default function LessonScreen() {
  const { id, moduleId, lessonId } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [lesson, setLesson] = useState(null);
  const [moduleLessons, setModuleLessons] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [celebration, setCelebration] = useState({
    visible: false,
    title: '',
    subtitle: '',
    xp: 0,
    icon: 'Trophy',
  });

  useEffect(() => {
    const pathData = learningContent[id];
    if (pathData) {
      const mod = pathData.modules?.find((m) => m.id === moduleId);
      if (mod) {
        setModuleLessons(mod.lessons || []);
        const found = mod.lessons?.find((l) => l.id === lessonId);
        setLesson(found || null);
      }
    }
  }, [id, moduleId, lessonId]);

  useEffect(() => {
    const checkStatus = async () => {
      const allProgress = await loadProgress();
      const pathEntry = allProgress.find((p) => p.id === id);
      const modDone = pathEntry?.completedLessons?.[moduleId] || [];
      setIsCompleted(modDone.includes(lessonId));
    };
    checkStatus();
  }, [id, moduleId, lessonId]);

  if (!lesson) {
    return (
      <SafeAreaView style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Lesson Not Found</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Return to Module</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const currentIdx = moduleLessons.findIndex((l) => l.id === lesson.id);

  const handleMarkComplete = async () => {
    await markLessonCompleted(id, moduleId, lesson.id);
    setIsCompleted(true);

    const result = await awardLessonXP(id, moduleId, lesson.id);

    if (result.alreadyAwarded) {
      Alert.alert(
        'Lesson Completed',
        'Lesson marked complete! (XP was already awarded previously for this lesson)'
      );
      return;
    }

    if (result.leveledUp) {
      setCelebration({
        visible: true,
        title: 'Level Up!',
        subtitle: `Awesome job! You reached Level ${result.newLevel}: ${result.newLevelTitle}!`,
        xp: result.totalAdded,
        icon: 'Award',
      });
    } else if (result.unlockedAchievements && result.unlockedAchievements.length > 0) {
      const firstAch = result.unlockedAchievements[0];
      setCelebration({
        visible: true,
        title: 'Achievement Unlocked!',
        subtitle: `You unlocked "${firstAch.title}"! ${firstAch.description}`,
        xp: result.totalAdded,
        icon: 'Trophy',
      });
    } else {
      const breakdownText = result.breakdown
        .map((b) => `• ${b.title}: +${b.xp} XP`)
        .join('\n');
      setCelebration({
        visible: true,
        title: 'Lesson Completed!',
        subtitle: `Great work finishing this lesson!\n\n${breakdownText}`,
        xp: result.totalAdded,
        icon: 'Sparkles',
      });
    }
  };

  const navigateLesson = (offset) => {
    const newIdx = currentIdx + offset;
    if (newIdx >= 0 && newIdx < moduleLessons.length) {
      const nextLesson = moduleLessons[newIdx];
      router.replace({
        pathname: `/learning-paths/${id}/module/${moduleId}/lesson/${nextLesson.id}`,
      });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top Header */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>
          Lesson {currentIdx + 1} of {moduleLessons.length}
        </Text>
        {isCompleted ? (
          <View style={styles.completedHeaderBadge}>
            <CheckCircle2 size={14} color="#10B981" />
            <Text style={styles.completedHeaderText}>Done</Text>
          </View>
        ) : (
          <View style={{ width: 44 }} />
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.lessonTitle}>{lesson.title}</Text>

        {/* Introduction Card */}
        {lesson.introduction && (
          <Card style={styles.introCard}>
            <View style={styles.introHeader}>
              <Lightbulb size={16} color="#F59E0B" />
              <Text style={styles.introHeaderText}>Overview</Text>
            </View>
            <Text style={styles.introText}>{lesson.introduction}</Text>
          </Card>
        )}

        {/* Objectives */}
        {lesson.objectives && lesson.objectives.length > 0 && (
          <View style={styles.objectivesSection}>
            <Text style={styles.sectionHeader}>Learning Objectives</Text>
            {lesson.objectives.map((obj, i) => (
              <View key={i} style={styles.objectiveRow}>
                <CheckCircle2 size={14} color="#22D3EE" style={{ marginTop: 2 }} />
                <Text style={styles.objectiveText}>{obj}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Main Content Body */}
        <View style={styles.bodySection}>
          <Text style={styles.sectionHeader}>Concept & Walkthrough</Text>
          <Text style={styles.bodyContent}>{lesson.content}</Text>
        </View>

        {/* Code Examples */}
        {lesson.examples && lesson.examples.length > 0 && (
          <View style={styles.examplesSection}>
            <View style={styles.examplesHeaderRow}>
              <Code size={16} color="#22D3EE" />
              <Text style={styles.sectionHeader}>Code Example</Text>
            </View>

            {lesson.examples.map((ex, idx) => (
              <Card key={idx} style={styles.codeCard}>
                <View style={styles.codeHeader}>
                  <Text style={styles.codeLanguage}>Example {idx + 1}</Text>
                </View>
                <View style={styles.codeBlock}>
                  <Text style={styles.codeText}>{ex.code}</Text>
                </View>
                {ex.explanation && (
                  <Text style={styles.codeExplanation}>{ex.explanation}</Text>
                )}
              </Card>
            ))}
          </View>
        )}

        {/* Summary Card */}
        {lesson.summary && (
          <Card style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Key Takeaway</Text>
            <Text style={styles.summaryText}>{lesson.summary}</Text>
          </Card>
        )}

        {/* Next Steps */}
        {lesson.nextSteps && (
          <Text style={styles.nextStepsText}>
            Next Steps: {lesson.nextSteps}
          </Text>
        )}

        {/* Bottom Actions Row */}
        <View style={styles.navigationRow}>
          <TouchableOpacity
            style={[styles.navBtn, currentIdx === 0 && styles.navBtnDisabled]}
            disabled={currentIdx === 0}
            onPress={() => navigateLesson(-1)}
          >
            <ChevronLeft size={16} color={currentIdx === 0 ? Colors.textMuted : '#FFFFFF'} />
            <Text style={[styles.navBtnText, currentIdx === 0 && styles.navBtnTextDisabled]}>
              Prev
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.completeBtn, isCompleted && styles.completeBtnDone]}
            onPress={handleMarkComplete}
          >
            <CheckCircle2 size={16} color="#FFFFFF" />
            <Text style={styles.completeBtnText}>
              {isCompleted ? 'Completed (+20 XP)' : 'Mark Complete'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navBtn,
              currentIdx === moduleLessons.length - 1 && styles.navBtnDisabled,
            ]}
            disabled={currentIdx === moduleLessons.length - 1}
            onPress={() => navigateLesson(1)}
          >
            <Text
              style={[
                styles.navBtnText,
                currentIdx === moduleLessons.length - 1 && styles.navBtnTextDisabled,
              ]}
            >
              Next
            </Text>
            <ChevronRight
              size={16}
              color={currentIdx === moduleLessons.length - 1 ? Colors.textMuted : '#FFFFFF'}
            />
          </TouchableOpacity>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Celebration Modal */}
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
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.semibold,
  },
  completedHeaderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  completedHeaderText: {
    fontSize: 10,
    color: '#10B981',
    fontWeight: Typography.weights.bold,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  lessonTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  introCard: {
    padding: Spacing.md,
    backgroundColor: 'rgba(245, 158, 11, 0.08)',
    borderColor: 'rgba(245, 158, 11, 0.25)',
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  introHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  introHeaderText: {
    fontSize: 11,
    fontWeight: Typography.weights.bold,
    color: '#F59E0B',
    textTransform: 'uppercase',
  },
  introText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  objectivesSection: {
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  objectiveRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: 4,
  },
  objectiveText: {
    flex: 1,
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  bodySection: {
    marginBottom: Spacing.md,
  },
  bodyContent: {
    fontSize: Typography.sizes.sm,
    color: Colors.text,
    lineHeight: 22,
  },
  examplesSection: {
    marginBottom: Spacing.md,
  },
  examplesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.xs,
  },
  codeCard: {
    padding: 0,
    overflow: 'hidden',
    backgroundColor: '#0F1629',
    borderColor: 'rgba(34, 211, 238, 0.2)',
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  codeHeader: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  codeLanguage: {
    fontSize: 10,
    color: '#22D3EE',
    fontWeight: Typography.weights.semibold,
  },
  codeBlock: {
    padding: Spacing.md,
  },
  codeText: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#E0E7FF',
    lineHeight: 18,
  },
  codeExplanation: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  summaryCard: {
    padding: Spacing.md,
    backgroundColor: 'rgba(139, 92, 246, 0.08)',
    borderColor: 'rgba(139, 92, 246, 0.25)',
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  summaryTitle: {
    fontSize: 11,
    fontWeight: Typography.weights.bold,
    color: '#A78BFA',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  summaryText: {
    fontSize: Typography.sizes.xs,
    color: Colors.text,
    lineHeight: 18,
  },
  nextStepsText: {
    fontSize: 11,
    color: Colors.textMuted,
    fontStyle: 'italic',
    marginBottom: Spacing.lg,
  },
  navigationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.card,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontSize: Typography.sizes.xs,
    color: '#FFFFFF',
    fontWeight: Typography.weights.semibold,
  },
  navBtnTextDisabled: {
    color: Colors.textMuted,
  },
  completeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    borderRadius: BorderRadius.md,
  },
  completeBtnDone: {
    backgroundColor: '#10B981',
  },
  completeBtnText: {
    fontSize: Typography.sizes.xs,
    color: '#FFFFFF',
    fontWeight: Typography.weights.bold,
  },
});
