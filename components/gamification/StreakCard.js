// components/gamification/StreakCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Flame, Trophy } from 'lucide-react-native';
import Card from '../Card';
import Colors from '../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../constants/typography';

export default function StreakCard({ streak, weeklyActivity }) {
  const currentStreak = streak?.current || 0;
  const longestStreak = streak?.longest || 0;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.left}>
          <View style={styles.flameCircle}>
            <Flame size={20} color="#F59E0B" />
          </View>
          <View>
            <View style={styles.streakNumberRow}>
              <Text style={styles.streakNumber}>{currentStreak}</Text>
              <Text style={styles.streakUnit}>day{currentStreak !== 1 ? 's' : ''}</Text>
            </View>
            <Text style={styles.streakLabel}>Current Streak</Text>
          </View>
        </View>

        <View style={styles.longestContainer}>
          <Trophy size={14} color="#8B5CF6" />
          <Text style={styles.longestLabel}>Best: {longestStreak}d</Text>
        </View>
      </View>

      {/* 7-Day Weekly Indicators */}
      {weeklyActivity && weeklyActivity.length > 0 && (
        <View style={styles.weekContainer}>
          {weeklyActivity.map((item, index) => (
            <View key={index} style={styles.dayCol}>
              <View
                style={[
                  styles.dayDot,
                  item.active && styles.dayDotActive,
                  item.isToday && styles.dayDotToday,
                ]}
              >
                {item.active && <Flame size={10} color="#FFFFFF" />}
              </View>
              <Text style={[styles.dayText, item.isToday && styles.dayTextToday]}>
                {item.day[0]}
              </Text>
            </View>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.md,
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  flameCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakNumberRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
  },
  streakNumber: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  streakUnit: {
    fontSize: Typography.sizes.xs,
    color: '#F59E0B',
    fontWeight: Typography.weights.semibold,
  },
  streakLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  longestContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  longestLabel: {
    fontSize: Typography.sizes.xs,
    color: '#8B5CF6',
    fontWeight: Typography.weights.medium,
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  dayCol: {
    alignItems: 'center',
    gap: 4,
  },
  dayDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayDotActive: {
    backgroundColor: '#F59E0B',
  },
  dayDotToday: {
    borderWidth: 1.5,
    borderColor: '#22D3EE',
  },
  dayText: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  dayTextToday: {
    color: '#22D3EE',
    fontWeight: Typography.weights.bold,
  },
});
