// components/gamification/CelebrationModal.js
import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as LucideIcons from 'lucide-react-native';
import Colors from '../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../constants/typography';

export default function CelebrationModal({
  visible,
  onClose,
  title = 'Congratulations!',
  subtitle,
  xpEarned = 0,
  iconName = 'Trophy',
  actionText = 'Awesome!',
  onAction,
}) {
  if (!visible) return null;

  // Resolve Lucide icon safely
  const IconComponent = LucideIcons[iconName] || LucideIcons.Trophy;

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#1E1145', '#151C30', '#0B1020']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            {/* Glowing Icon Container */}
            <View style={styles.iconGlowWrap}>
              <LinearGradient
                colors={['#8B5CF6', '#22D3EE']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.iconCircle}
              >
                <IconComponent size={38} color="#FFFFFF" />
              </LinearGradient>
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

            {/* XP Badge */}
            {xpEarned > 0 && (
              <View style={styles.xpBadge}>
                <LucideIcons.Sparkles size={16} color="#22D3EE" />
                <Text style={styles.xpBadgeText}>+{xpEarned} XP Earned</Text>
              </View>
            )}

            {/* Action Buttons */}
            <TouchableOpacity
              style={styles.actionBtn}
              activeOpacity={0.8}
              onPress={() => {
                if (onAction) onAction();
                onClose();
              }}
            >
              <LinearGradient
                colors={Colors.primaryGradient || ['#8B5CF6', '#6D28D9']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.actionBtnInner}
              >
                <Text style={styles.actionBtnText}>{actionText}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={styles.closeBtnText}>Dismiss</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 7, 15, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 360,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(139, 92, 246, 0.4)',
    elevation: 20,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
  },
  cardGradient: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  iconGlowWrap: {
    marginBottom: Spacing.md,
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 14,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    borderColor: 'rgba(34, 211, 238, 0.4)',
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  xpBadgeText: {
    color: '#22D3EE',
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
  },
  actionBtn: {
    width: '100%',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  actionBtnInner: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
  },
  closeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  closeBtnText: {
    color: Colors.textMuted,
    fontSize: Typography.sizes.xs,
  },
});
