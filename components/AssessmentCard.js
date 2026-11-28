import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as LucideIcons from 'lucide-react-native';
import Badge from './Badge';
import Colors from '../constants/colors';
import Typography from '../constants/typography';
import { BorderRadius, Spacing } from '../constants/typography';

const AssessmentCard = ({ assessment, onPress }) => {
  const iconName = assessment.icon
    ?.split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  const IconComponent = LucideIcons[iconName] || LucideIcons.FileText;

  const getDifficultyVariant = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'success';
      case 'Intermediate': return 'warning';
      case 'Advanced': return 'error';
      default: return 'default';
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress && onPress(assessment)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: `${assessment.color}20` }]}>
          <IconComponent size={22} color={assessment.color} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.title} numberOfLines={1}>{assessment.title}</Text>
          <Text style={styles.category}>{assessment.category}</Text>
        </View>
      </View>
      
      <Text style={styles.description} numberOfLines={2}>
        {assessment.description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.footerLeft}>
          <Badge
            text={assessment.difficulty}
            variant={getDifficultyVariant(assessment.difficulty)}
            size="sm"
          />
          <View style={styles.meta}>
            <View style={styles.metaItem}>
              <LucideIcons.Clock size={12} color={Colors.textSecondary} />
              <Text style={styles.metaText}>{assessment.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <LucideIcons.HelpCircle size={12} color={Colors.textSecondary} />
              <Text style={styles.metaText}>{assessment.questions} Q</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => onPress && onPress(assessment)}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>Start Assessment</Text>
          <LucideIcons.ArrowRight size={14} color={Colors.text} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  title: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
  category: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  description: {
    fontSize: Typography.sizes.sm,
    color: Colors.textMuted,
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: 4,
  },
  startButtonText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
  },
});

export default AssessmentCard;
