import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as LucideIcons from 'lucide-react-native';
import {
  ArrowLeft,
  Clock,
  HelpCircle,
  Users,
  Star,
  CheckCircle2,
  Play,
} from 'lucide-react-native';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { Spacing, BorderRadius } from '../../constants/typography';
import { assessments } from '../../data/assessments';

export default function AssessmentDetailScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const [started, setStarted] = useState(false);

  const assessment = assessments.find((item) => item.id === id) || assessments[0];

  const iconName = assessment.icon
    ?.split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  const IconComponent = LucideIcons[iconName] || LucideIcons.FileText;

  const getDifficultyVariant = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'success';
      case 'Intermediate':
        return 'warning';
      case 'Advanced':
        return 'error';
      default:
        return 'default';
    }
  };

  const handleStart = () => {
    setStarted(true);
    Alert.alert(
      'Assessment Ready',
      `You are starting "${assessment.title}" (${assessment.questions} questions, ${assessment.duration}).\n\nInteractive AI-driven question engine will be connected in the next phase.`,
      [{ text: 'Got it' }]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle} numberOfLines={1}>
          Assessment Details
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Card */}
        <Card style={styles.heroCard}>
          <View
            style={[
              styles.iconBox,
              { backgroundColor: `${assessment.color}20` },
            ]}
          >
            <IconComponent size={36} color={assessment.color} />
          </View>
          <Text style={styles.title}>{assessment.title}</Text>
          <Text style={styles.category}>{assessment.category}</Text>
          <View style={styles.badgeWrap}>
            <Badge
              text={assessment.difficulty}
              variant={getDifficultyVariant(assessment.difficulty)}
            />
          </View>
          <Text style={styles.description}>{assessment.description}</Text>
        </Card>

        {/* Quick Info Grid */}
        <View style={styles.infoGrid}>
          <Card style={styles.infoItem}>
            <Clock size={20} color={Colors.secondary} />
            <Text style={styles.infoValue}>{assessment.duration}</Text>
            <Text style={styles.infoLabel}>Duration</Text>
          </Card>
          <Card style={styles.infoItem}>
            <HelpCircle size={20} color={Colors.primary} />
            <Text style={styles.infoValue}>{assessment.questions}</Text>
            <Text style={styles.infoLabel}>Questions</Text>
          </Card>
          <Card style={styles.infoItem}>
            <Star size={20} color={Colors.warning} />
            <Text style={styles.infoValue}>{assessment.rating}</Text>
            <Text style={styles.infoLabel}>Rating</Text>
          </Card>
        </View>

        {/* Assessment Guidelines */}
        <Card style={styles.guidelinesCard}>
          <Text style={styles.sectionTitle}>Before You Begin</Text>
          <View style={styles.guidelineRow}>
            <CheckCircle2 size={18} color={Colors.success} />
            <Text style={styles.guidelineText}>
              Adaptive questions tailored to your skill level
            </Text>
          </View>
          <View style={styles.guidelineRow}>
            <CheckCircle2 size={18} color={Colors.success} />
            <Text style={styles.guidelineText}>
              Detailed strength & weakness breakdown upon completion
            </Text>
          </View>
          <View style={styles.guidelineRow}>
            <Users size={18} color={Colors.secondary} />
            <Text style={styles.guidelineText}>
              {assessment.enrolled.toLocaleString()} learners have taken this
            </Text>
          </View>
        </Card>

        <Button
          title={started ? 'Assessment In Progress...' : 'Start Assessment'}
          onPress={handleStart}
          size="lg"
          icon={<Play size={18} color={Colors.text} />}
          style={styles.startButton}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing['3xl'],
  },
  heroCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.base,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    textAlign: 'center',
  },
  category: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  badgeWrap: {
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.base,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  infoValue: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginTop: Spacing.sm,
  },
  infoLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  guidelinesCard: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  guidelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  guidelineText: {
    flex: 1,
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  startButton: {
    marginTop: Spacing.xs,
  },
});
