// components/gamification/DailyGoalCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Target, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react-native';
import Card from '../Card';
import ProgressBar from '../ProgressBar';
import Colors from '../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../constants/typography';

export default function DailyGoalCard({ dailyGoal, onPress }) {
  const target = dailyGoal?.target || 1;
  const progress = dailyGoal?.todayProgress || 0;
  const isCompleted = dailyGoal?.completedToday || progress >= target;
  const percent = Math.min(100, Math.round((progress / target) * 100));

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <View style={styles.left}>
            <View
              style={[
                styles.iconCircle,
                isCompleted && styles.iconCircleCompleted,
              ]}
            >
              {isCompleted ? (
                <CheckCircle2 size={20} color="#10B981" />
              ) : (
                <Target size={20} color="#22D3EE" />
              )}
            </View>
            <View>
              <Text style={styles.title}>Daily Goal</Text>
              <Text style={styles.subtext}>
                {progress} of {target} {dailyGoal?.type === 'minutes' ? 'min' : 'lesson'}{target !== 1 && dailyGoal?.type !== 'minutes' ? 's' : ''}
              </Text>
            </View>
          </View>

          <View style={styles.right}>
            {isCompleted ? (
              <View style={styles.completedBadge}>
                <Sparkles size={12} color="#10B981" />
                <Text style={styles.completedText}>+30 XP</Text>
              </View>
            ) : (
              <View style={styles.arrowWrap}>
                <Text style={styles.editText}>Edit</Text>
                <ChevronRight size={14} color={Colors.textSecondary} />
              </View>
            )}
          </View>
        </View>

        <ProgressBar
          progress={percent}
          height={6}
          color={isCompleted ? '#10B981' : '#22D3EE'}
          backgroundColor="rgba(34, 211, 238, 0.15)"
          style={{ marginTop: Spacing.sm }}
        />
      </Card>
    </TouchableOpacity>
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
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircleCompleted: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  title: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  subtext: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  completedText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: '#10B981',
  },
  arrowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  editText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
});
