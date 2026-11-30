import React, { useState, useEffect, useCallback } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert, Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  User, Mail, Award, BookOpen, Bell, Edit3,
  LogOut, ChevronRight, Shield, HelpCircle, Star,
  Settings, Trophy, Target, BarChart2, Zap, Flame,
} from 'lucide-react-native';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import ProgressBar from '../../components/ProgressBar';
import ProfileOption from '../../components/ProfileOption';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { Spacing, BorderRadius } from '../../constants/typography';
import { userData } from '../../data/user';
import {
  loadGamificationState,
  getLevelInfo,
  getGamificationStats,
} from '../../utils/gamification';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [gamification, setGamification] = useState(null);

  const loadGamification = useCallback(async () => {
    const st = await loadGamificationState();
    const stats = getGamificationStats(st);
    setGamification({ state: st, stats });
  }, []);

  useEffect(() => {
    loadGamification();
  }, [loadGamification]);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  const showComingSoon = (feature) => {
    Alert.alert('Coming Soon', `${feature} will be available in a future update!`);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>{userData.initials}</Text>
          </View>
          <Text style={styles.name}>{userData.name}</Text>
          <View style={styles.emailRow}>
            <Mail size={14} color={Colors.textSecondary} />
            <Text style={styles.email}>{userData.email}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 4 }}>
            <Badge
              text={
                gamification
                  ? `Level ${gamification.stats.levelInfo.level}: ${gamification.stats.levelInfo.title}`
                  : userData.skillLevel
              }
              variant="default"
            />
            {gamification && (
              <Badge
                text={`${gamification.stats.totalXP} XP`}
                variant="success"
              />
            )}
          </View>
        </View>

        {/* Quick Stats */}
        <Card style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {gamification ? gamification.stats.totalXP : userData.overallScore}
              </Text>
              <Text style={styles.statLabel}>Total XP</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {gamification
                  ? gamification.stats.assessmentsCompleted
                  : userData.totalAssessments}
              </Text>
              <Text style={styles.statLabel}>Assessments</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {gamification
                  ? `${gamification.stats.streak}d`
                  : `${userData.learningStreak}d`}
              </Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
          </View>
        </Card>

        {/* Gamification & Achievements Hub */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gamification & Milestones</Text>
          <Card padding={0}>
            <ProfileOption
              icon={<Trophy size={20} color="#22D3EE" />}
              title="Badges & Achievements"
              subtitle={
                gamification
                  ? `${gamification.stats.achievementsUnlocked} of ${gamification.stats.totalAchievements} unlocked`
                  : 'View all your achievement badges'
              }
              onPress={() => router.push('/achievements')}
            />
            <View style={styles.optionDivider} />
            <ProfileOption
              icon={<BarChart2 size={20} color="#8B5CF6" />}
              title="Gamification Statistics"
              subtitle="XP activity breakdown, levels, streak stats"
              onPress={() => router.push('/gamification-stats')}
            />
            <View style={styles.optionDivider} />
            <ProfileOption
              icon={<Target size={20} color="#10B981" />}
              title="Daily Learning Goal"
              subtitle={
                gamification
                  ? `Target: ${gamification.state.dailyGoal?.target || 1} lesson/day`
                  : 'Customize your daily learning goals'
              }
              onPress={() => router.push('/daily-goals')}
            />
          </Card>
        </View>

        {/* Skills Being Learned */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills Being Learned</Text>
          <Card>
            {userData.skills.slice(0, 4).map((skill, index) => (
              <View
                key={skill.id}
                style={[
                  styles.skillItem,
                  index < 3 && styles.skillBorder,
                ]}
              >
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillLevel}>{skill.level}%</Text>
                </View>
                <ProgressBar
                  progress={skill.level}
                  height={4}
                  color={Colors.primary}
                  style={{ marginTop: 6 }}
                />
              </View>
            ))}
          </Card>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.achievementsScroll}
          >
            {userData.achievements.map((achievement) => (
              <View
                key={achievement.id}
                style={[
                  styles.achievementCard,
                  !achievement.earned && styles.achievementLocked,
                ]}
              >
                <View style={[
                  styles.achievementIcon,
                  achievement.earned
                    ? { backgroundColor: 'rgba(139, 92, 246, 0.15)' }
                    : { backgroundColor: 'rgba(107, 114, 128, 0.15)' },
                ]}>
                  {achievement.icon === 'award' && <Award size={24} color={achievement.earned ? Colors.primary : Colors.textMuted} />}
                  {achievement.icon === 'flame' && <Star size={24} color={achievement.earned ? '#F59E0B' : Colors.textMuted} />}
                  {achievement.icon === 'compass' && <BookOpen size={24} color={achievement.earned ? Colors.secondary : Colors.textMuted} />}
                  {achievement.icon === 'trophy' && <Award size={24} color={achievement.earned ? Colors.success : Colors.textMuted} />}
                  {achievement.icon === 'shield' && <Shield size={24} color={achievement.earned ? Colors.primary : Colors.textMuted} />}
                </View>
                <Text style={[
                  styles.achievementTitle,
                  !achievement.earned && styles.lockedText,
                ]} numberOfLines={1}>
                  {achievement.title}
                </Text>
                <Text style={styles.achievementDesc} numberOfLines={2}>
                  {achievement.description}
                </Text>
                {achievement.earned && (
                  <Badge text="Earned" variant="success" size="sm" />
                )}
                {!achievement.earned && (
                  <Badge text="Locked" variant="default" size="sm" />
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <Card padding={0}>
            <ProfileOption
              icon={<Bell size={20} color={Colors.primary} />}
              title="Notifications"
              subtitle="Reminders, streak alerts, goals"
              onPress={() => router.push('/notification-settings')}
            />
            <View style={styles.optionDivider} />
            <ProfileOption
              icon={<Edit3 size={20} color={Colors.secondary} />}
              title="Edit Profile"
              subtitle="Update your personal info"
              onPress={() => showComingSoon('Edit Profile')}
            />
            <View style={styles.optionDivider} />
            <ProfileOption
              icon={<Settings size={20} color={Colors.textSecondary} />}
              title="Preferences"
              subtitle="App language, theme, and more"
              onPress={() => showComingSoon('Preferences')}
            />
            <View style={styles.optionDivider} />
            <ProfileOption
              icon={<HelpCircle size={20} color={Colors.warning} />}
              title="Help & Support"
              subtitle="FAQ and contact us"
              onPress={() => showComingSoon('Help & Support')}
            />
            <View style={styles.optionDivider} />
            <ProfileOption
              icon={<LogOut size={20} color={Colors.error} />}
              title="Logout"
              onPress={handleLogout}
              danger
              showArrow={false}
            />
          </Card>
        </View>

        {/* App Version */}
        <Text style={styles.version}>SkillUp AI v1.0.0</Text>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  // Profile Header
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    borderWidth: 3,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  avatarLargeText: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  name: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.md,
  },
  email: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
  },
  // Stats
  statsCard: {
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  // Sections
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  // Skills
  skillItem: {
    paddingVertical: Spacing.md,
  },
  skillBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skillName: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.medium,
    color: Colors.text,
  },
  skillLevel: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  // Achievements
  achievementsScroll: {
    gap: Spacing.md,
    paddingRight: Spacing.lg,
  },
  achievementCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.base,
    width: 150,
    alignItems: 'center',
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  achievementTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  lockedText: {
    color: Colors.textMuted,
  },
  achievementDesc: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
    lineHeight: 16,
  },
  // Options
  optionDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.base,
  },
  // Version
  version: {
    textAlign: 'center',
    fontSize: Typography.sizes.sm,
    color: Colors.textMuted,
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
});
