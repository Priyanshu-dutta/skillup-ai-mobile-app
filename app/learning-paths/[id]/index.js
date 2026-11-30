// app/learning-paths/[id]/index.js
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Lock,
} from 'lucide-react-native';
import { useLearningPaths } from '../../../hooks/useLearningPaths';
import { learningContent } from '../../../data/learningContent';
import ProgressBar from '../../../components/ProgressBar';
import Card from '../../../components/Card';
import Colors from '../../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../../constants/typography';

export default function LearningPathDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { paths, loading } = useLearningPaths();

  const path = useMemo(() => paths.find((p) => p.id === id), [paths, id]);
  const content = useMemo(() => learningContent[id], [id]);

  if (loading) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading Roadmap...</Text>
      </View>
    );
  }

  if (!path) {
    return (
      <SafeAreaView style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.notFoundText}>Learning Path Not Found</Text>
        <TouchableOpacity style={styles.backBtnAction} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Return to Learning Paths</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const modules = content?.modules || [];
  const firstModuleId = modules[0]?.id || 'm1';

  const handleStartOrContinue = () => {
    router.push({
      pathname: `/learning-paths/${path.id}/module/${firstModuleId}`,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>
          {path.title}
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Card */}
        <LinearGradient
          colors={['#1E1145', '#151C30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.tagRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>{path.category}</Text>
            </View>
            <View style={styles.difficultyBadge}>
              <Text style={styles.difficultyBadgeText}>{path.difficulty}</Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>{path.title}</Text>
          <Text style={styles.heroDesc}>{path.description}</Text>

          {/* Quick Metrics */}
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Clock size={14} color="#22D3EE" />
              <Text style={styles.metricText}>{path.estimatedDuration} total</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <BookOpen size={14} color="#8B5CF6" />
              <Text style={styles.metricText}>{modules.length} modules</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <Award size={14} color="#10B981" />
              <Text style={styles.metricText}>+200 XP Bonus</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>Roadmap Progress</Text>
              <Text style={styles.progressPercent}>{path.progress || 0}%</Text>
            </View>
            <ProgressBar
              progress={path.progress || 0}
              height={7}
              color={Colors.primary}
              backgroundColor="rgba(139, 92, 246, 0.2)"
              style={{ marginTop: 6 }}
            />
          </View>
        </LinearGradient>

        {/* Start / Continue Button */}
        <TouchableOpacity
          style={styles.actionBtn}
          activeOpacity={0.85}
          onPress={handleStartOrContinue}
        >
          <LinearGradient
            colors={Colors.primaryGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.actionBtnInner}
          >
            <Sparkles size={18} color="#FFFFFF" />
            <Text style={styles.actionBtnText}>
              {path.progress > 0 ? 'Continue Learning' : 'Start Learning Path'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Learning Objectives */}
        {path.objectives && path.objectives.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What You Will Master</Text>
            <Card style={styles.objectivesCard}>
              {path.objectives.map((obj, idx) => (
                <View key={idx} style={styles.objectiveRow}>
                  <CheckCircle2 size={16} color="#10B981" style={{ marginTop: 2 }} />
                  <Text style={styles.objectiveText}>{obj}</Text>
                </View>
              ))}
            </Card>
          </View>
        )}

        {/* Skills Covered Tags */}
        {path.skillsCovered && path.skillsCovered.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills Covered</Text>
            <View style={styles.skillsWrap}>
              {path.skillsCovered.map((skill, idx) => (
                <View key={idx} style={styles.skillChip}>
                  <Text style={styles.skillChipText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Structured Modules Roadmap */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Roadmap & Modules</Text>
          {modules.length === 0 ? (
            <Card style={styles.emptyModuleCard}>
              <Text style={styles.emptyModuleText}>
                Modules for this roadmap are being finalized. Check back soon!
              </Text>
            </Card>
          ) : (
            modules.map((mod, index) => {
              const lessonsCount = mod.lessons?.length || 0;
              return (
                <TouchableOpacity
                  key={mod.id}
                  activeOpacity={0.85}
                  onPress={() =>
                    router.push({
                      pathname: `/learning-paths/${path.id}/module/${mod.id}`,
                    })
                  }
                >
                  <Card style={styles.moduleCard}>
                    <View style={styles.moduleHeader}>
                      <View style={styles.moduleNumberCircle}>
                        <Text style={styles.moduleNumberText}>{index + 1}</Text>
                      </View>
                      <View style={styles.moduleInfo}>
                        <Text style={styles.moduleTitle}>{mod.title}</Text>
                        <Text style={styles.moduleMeta}>
                          {mod.estimatedDuration} • {lessonsCount} lesson{lessonsCount !== 1 ? 's' : ''}
                        </Text>
                      </View>
                      <ChevronRight size={18} color={Colors.textSecondary} />
                    </View>
                    <Text style={styles.moduleDesc} numberOfLines={2}>
                      {mod.description}
                    </Text>
                  </Card>
                </TouchableOpacity>
              );
            })
          )}
        </View>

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
  notFoundText: {
    color: Colors.text,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    marginBottom: Spacing.md,
  },
  backBtnAction: {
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
    marginBottom: Spacing.md,
  },
  tagRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  categoryBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  categoryBadgeText: {
    color: '#A78BFA',
    fontSize: 10,
    fontWeight: Typography.weights.semibold,
  },
  difficultyBadge: {
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  difficultyBadgeText: {
    color: '#22D3EE',
    fontSize: 10,
    fontWeight: Typography.weights.semibold,
  },
  heroTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  heroDesc: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
    justifyContent: 'center',
  },
  metricDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  metricText: {
    fontSize: 11,
    color: Colors.text,
    fontWeight: Typography.weights.medium,
  },
  progressContainer: {
    marginTop: Spacing.xs,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  progressPercent: {
    fontSize: 11,
    color: '#A78BFA',
    fontWeight: Typography.weights.bold,
  },
  actionBtn: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  actionBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 14,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  objectivesCard: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  objectiveRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  objectiveText: {
    flex: 1,
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  skillChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  skillChipText: {
    fontSize: 11,
    color: '#22D3EE',
    fontWeight: Typography.weights.medium,
  },
  moduleCard: {
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  moduleNumberCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleNumberText: {
    fontSize: 12,
    fontWeight: Typography.weights.bold,
    color: '#FFFFFF',
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  moduleMeta: {
    fontSize: 10,
    color: Colors.textMuted,
    marginTop: 2,
  },
  moduleDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    lineHeight: 16,
  },
  emptyModuleCard: {
    padding: Spacing.md,
    alignItems: 'center',
  },
  emptyModuleText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
