// components/learning/LearningPathCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock, BookOpen, ChevronRight, Sparkles } from 'lucide-react-native';
import Colors from '../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../constants/typography';
import ProgressBar from '../ProgressBar';

export const LearningPathCard = ({ path, variant = 'vertical', style }) => {
  const router = useRouter();

  if (!path) return null;

  const handlePress = () => {
    router.push({ pathname: `/learning-paths/${path.id}` });
  };

  const isHorizontal = variant === 'horizontal';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[
        styles.card,
        isHorizontal && styles.cardHorizontal,
        style,
      ]}
      onPress={handlePress}
    >
      <LinearGradient
        colors={['#151C30', '#1B2440']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientInner}
      >
        <View style={styles.topRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{path.category || 'General'}</Text>
          </View>
          {path.recommended && (
            <View style={styles.recommendedBadge}>
              <Sparkles size={11} color="#22D3EE" />
              <Text style={styles.recommendedText}>Featured</Text>
            </View>
          )}
        </View>

        <Text style={styles.title} numberOfLines={isHorizontal ? 1 : 2}>
          {path.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {path.description}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Clock size={12} color={Colors.textSecondary} />
            <Text style={styles.metaText}>{path.estimatedDuration || '20h'}</Text>
          </View>
          <View style={styles.metaDot} />
          <View style={styles.metaItem}>
            <BookOpen size={12} color={Colors.textSecondary} />
            <Text style={styles.metaText}>{path.modules || 4} modules</Text>
          </View>
          <View style={styles.metaDot} />
          <Text style={styles.difficultyText}>{path.difficulty || 'Beginner'}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Progress</Text>
            <Text style={styles.progressValue}>{path.progress || 0}%</Text>
          </View>
          <ProgressBar
            progress={path.progress || 0}
            height={5}
            color={Colors.primary}
            backgroundColor="rgba(139, 92, 246, 0.15)"
            style={{ marginTop: 4 }}
          />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default LearningPathCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: Spacing.md,
  },
  cardHorizontal: {
    width: 260,
    marginRight: Spacing.md,
    marginBottom: 0,
  },
  gradientInner: {
    padding: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  categoryBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  categoryText: {
    color: '#A78BFA',
    fontSize: 10,
    fontWeight: Typography.weights.semibold,
  },
  recommendedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 238, 0.3)',
  },
  recommendedText: {
    color: '#22D3EE',
    fontSize: 10,
    fontWeight: Typography.weights.bold,
  },
  title: {
    color: Colors.text,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    marginTop: 4,
    marginBottom: 4,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: Typography.sizes.xs,
    lineHeight: 18,
    marginBottom: Spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textMuted,
    marginHorizontal: 6,
  },
  metaText: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  difficultyText: {
    color: '#22D3EE',
    fontSize: 11,
    fontWeight: Typography.weights.medium,
  },
  footer: {
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  progressValue: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.semibold,
  },
});
