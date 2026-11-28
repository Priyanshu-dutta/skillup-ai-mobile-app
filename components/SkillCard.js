import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as LucideIcons from 'lucide-react-native';
import ProgressBar from './ProgressBar';
import Badge from './Badge';
import Colors from '../constants/colors';
import Typography from '../constants/typography';
import { BorderRadius, Spacing } from '../constants/typography';

const SkillCard = ({
  skill,
  onPress,
  variant = 'default', // 'default', 'compact', 'recommended'
}) => {
  const getSkillLevel = (score) => {
    if (score >= 80) return { text: 'Advanced', variant: 'success' };
    if (score >= 50) return { text: 'Intermediate', variant: 'warning' };
    return { text: 'Beginner', variant: 'info' };
  };

  const level = getSkillLevel(skill.level || skill.score || 0);

  if (variant === 'compact') {
    return (
      <TouchableOpacity
        style={styles.compactContainer}
        onPress={() => onPress && onPress(skill)}
        activeOpacity={0.7}
      >
        <View style={styles.compactHeader}>
          <Text style={styles.compactTitle} numberOfLines={1}>{skill.name}</Text>
          <Text style={styles.compactScore}>{skill.level || skill.score}%</Text>
        </View>
        <ProgressBar
          progress={skill.level || skill.score || 0}
          height={6}
          color={skill.color || Colors.primary}
        />
      </TouchableOpacity>
    );
  }

  if (variant === 'recommended') {
    // Convert icon name to PascalCase
    const iconName = skill.icon
      ?.split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const IconComponent = LucideIcons[iconName] || LucideIcons.BookOpen;

    return (
      <TouchableOpacity
        style={styles.recommendedContainer}
        onPress={() => onPress && onPress(skill)}
        activeOpacity={0.7}
      >
        <View style={[styles.recommendedIcon, { backgroundColor: `${skill.color}20` }]}>
          <IconComponent size={24} color={skill.color} />
        </View>
        <Text style={styles.recommendedTitle} numberOfLines={1}>{skill.title}</Text>
        <Badge text={skill.difficulty} variant={
          skill.difficulty === 'Beginner' ? 'success' :
          skill.difficulty === 'Intermediate' ? 'warning' : 'error'
        } size="sm" />
        <Text style={styles.recommendedDuration}>{skill.duration}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress && onPress(skill)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{skill.name}</Text>
        <Badge text={level.text} variant={level.variant} size="sm" />
      </View>
      <Text style={styles.category}>{skill.category}</Text>
      <ProgressBar
        progress={skill.level || skill.score || 0}
        height={6}
        color={skill.color || Colors.primary}
        showLabel
        label="Progress"
        style={{ marginTop: Spacing.sm }}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  category: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  // Compact variant
  compactContainer: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  compactTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
    flex: 1,
  },
  compactScore: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  // Recommended variant
  recommendedContainer: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    width: 160,
    marginRight: Spacing.md,
    alignItems: 'center',
  },
  recommendedIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  recommendedTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  recommendedDuration: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});

export default SkillCard;
