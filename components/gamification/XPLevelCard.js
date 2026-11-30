// components/gamification/XPLevelCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Award, ChevronRight, Zap } from 'lucide-react-native';
import Colors from '../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../constants/typography';
import ProgressBar from '../ProgressBar';

export default function XPLevelCard({ levelInfo, onPress }) {
  if (!levelInfo) return null;

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
      <LinearGradient
        colors={['#1E1145', '#151C30']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.topRow}>
          <View style={styles.levelBadge}>
            <LinearGradient
              colors={['#8B5CF6', '#22D3EE']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.levelIconCircle}
            >
              <Award size={18} color="#FFFFFF" />
            </LinearGradient>
            <View>
              <Text style={styles.levelTitle}>
                Level {levelInfo.level}: {levelInfo.title}
              </Text>
              <Text style={styles.xpText}>{levelInfo.currentXP} Total XP</Text>
            </View>
          </View>

          <View style={styles.rightAction}>
            <Text style={styles.statsLink}>Stats</Text>
            <ChevronRight size={14} color="#22D3EE" />
          </View>
        </View>

        {/* Progress to Next Level */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <View style={styles.xpGainRow}>
              <Zap size={12} color="#F59E0B" />
              <Text style={styles.progressSubtext}>
                {levelInfo.xpRemaining > 0
                  ? `${levelInfo.xpRemaining} XP to Level ${levelInfo.level + 1}`
                  : 'Max level reached!'}
              </Text>
            </View>
            <Text style={styles.percentText}>{levelInfo.progressPercent}%</Text>
          </View>
          <ProgressBar
            progress={levelInfo.progressPercent}
            height={6}
            color="#8B5CF6"
            backgroundColor="rgba(139, 92, 246, 0.2)"
            style={{ marginTop: 6 }}
          />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    marginBottom: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  levelIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  xpText: {
    fontSize: Typography.sizes.xs,
    color: '#22D3EE',
    fontWeight: Typography.weights.medium,
    marginTop: 2,
  },
  rightAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 211, 238, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    gap: 2,
  },
  statsLink: {
    fontSize: Typography.sizes.xs,
    color: '#22D3EE',
    fontWeight: Typography.weights.semibold,
  },
  progressSection: {
    marginTop: Spacing.sm,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  xpGainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  progressSubtext: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  percentText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
});
