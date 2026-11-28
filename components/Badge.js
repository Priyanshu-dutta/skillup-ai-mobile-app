import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';
import Typography from '../constants/typography';
import { BorderRadius, Spacing } from '../constants/typography';

const Badge = ({
  text,
  variant = 'default', // 'default', 'success', 'warning', 'error', 'info'
  size = 'md', // 'sm', 'md'
}) => {
  const getColors = () => {
    switch (variant) {
      case 'success':
        return { bg: 'rgba(34, 197, 94, 0.15)', text: Colors.success };
      case 'warning':
        return { bg: 'rgba(245, 158, 11, 0.15)', text: Colors.warning };
      case 'error':
        return { bg: 'rgba(239, 68, 68, 0.15)', text: Colors.error };
      case 'info':
        return { bg: 'rgba(34, 211, 238, 0.15)', text: Colors.secondary };
      default:
        return { bg: 'rgba(139, 92, 246, 0.15)', text: Colors.primary };
    }
  };

  const colors = getColors();

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: colors.bg },
        size === 'sm' && styles.badgeSm,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: colors.text },
          size === 'sm' && styles.textSm,
        ]}
      >
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  text: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
  },
  textSm: {
    fontSize: Typography.sizes.xs,
  },
});

export default Badge;
