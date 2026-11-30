// app/learning-paths/[id]/module/[moduleId]/lesson/[lessonId].js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { learningContent } from '../../../../../../data/learningContent';
import { markLessonCompleted } from '../../../../../../utils/learningProgress';
import { awardLessonXP } from '../../../../../../utils/gamification';
import CelebrationModal from '../../../../../../components/gamification/CelebrationModal';
import Colors from '../../../../../../constants/colors';

export default function LessonScreen() {
  const { id, moduleId, lessonId } = useLocalSearchParams();
  const router = useRouter();
  const [lesson, setLesson] = useState(null);
  const [moduleLessons, setModuleLessons] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [celebration, setCelebration] = useState({
    visible: false,
    title: '',
    subtitle: '',
    xp: 0,
    icon: 'Trophy',
  });

  useEffect(() => {
    const pathData = learningContent[id];
    if (pathData) {
      const mod = pathData.modules.find((m) => m.id === moduleId);
      if (mod) {
        setModuleLessons(mod.lessons);
        const les = mod.lessons.find((l) => l.id === lessonId);
        setLesson(les);
      }
    }
  }, [id, moduleId, lessonId]);

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Lesson not found.</Text>
      </View>
    );
  }

  const markComplete = async () => {
    await markLessonCompleted(id, moduleId, lesson.id);
    setIsCompleted(true);

    const result = await awardLessonXP(id, moduleId, lesson.id);
    if (result.alreadyAwarded) {
      Alert.alert('Lesson Completed', 'Lesson marked complete! (XP was already awarded previously)');
      return;
    }

    if (result.leveledUp) {
      setCelebration({
        visible: true,
        title: 'Level Up!',
        subtitle: `Awesome job! You reached Level ${result.newLevel}: ${result.newLevelTitle}!`,
        xp: result.totalAdded,
        icon: 'Award',
      });
    } else if (result.unlockedAchievements && result.unlockedAchievements.length > 0) {
      const firstAch = result.unlockedAchievements[0];
      setCelebration({
        visible: true,
        title: 'Achievement Unlocked!',
        subtitle: `You unlocked "${firstAch.title}"! ${firstAch.description}`,
        xp: result.totalAdded,
        icon: 'Trophy',
      });
    } else {
      const breakdownText = result.breakdown.map((b) => `• ${b.title}: +${b.xp} XP`).join('\n');
      setCelebration({
        visible: true,
        title: 'Lesson Completed!',
        subtitle: `Great work finishing this lesson!\n\n${breakdownText}`,
        xp: result.totalAdded,
        icon: 'Sparkles',
      });
    }
  };

  const navigateLesson = (offset) => {
    const currentIdx = moduleLessons.findIndex((l) => l.id === lesson.id);
    const newIdx = currentIdx + offset;
    if (newIdx >= 0 && newIdx < moduleLessons.length) {
      const nextLesson = moduleLessons[newIdx];
      router.replace({ pathname: `/learning-paths/${id}/module/${moduleId}/lesson/${nextLesson.id}` });
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.sectionHeader}>Introduction</Text>
      <Text style={styles.paragraph}>{lesson.introduction}</Text>
      <Text style={styles.sectionHeader}>Content</Text>
      <Text style={styles.paragraph}>{lesson.content}</Text>
      {lesson.examples && lesson.examples.length > 0 && (
        <View style={styles.examples}>
          {lesson.examples.map((ex, idx) => (
            <View key={idx} style={styles.exampleBlock}>
              <Text style={styles.code}>{ex.code}</Text>
              <Text style={styles.explanation}>{ex.explanation}</Text>
            </View>
          ))}
        </View>
      )}
      <Text style={styles.sectionHeader}>Summary</Text>
      <Text style={styles.paragraph}>{lesson.summary}</Text>
      <View style={styles.navigation}>
        <TouchableOpacity onPress={() => navigateLesson(-1)} disabled={moduleLessons.findIndex(l => l.id === lesson.id) === 0} style={styles.navButton}>
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={markComplete} style={styles.navButton}>
          <Text style={styles.navButtonText}>Mark Complete</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigateLesson(1)} disabled={moduleLessons.findIndex(l => l.id === lesson.id) === moduleLessons.length - 1} style={styles.navButton}>
          <Text style={styles.navButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <CelebrationModal
        visible={celebration.visible}
        onClose={() => setCelebration({ ...celebration, visible: false })}
        title={celebration.title}
        subtitle={celebration.subtitle}
        xpEarned={celebration.xp}
        iconName={celebration.icon}
        onAction={() => router.push('/achievements')}
        actionText="View Achievements"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16 },
  title: { fontSize: 24, fontWeight: '600', color: Colors.text, marginBottom: 12 },
  sectionHeader: { fontSize: 18, fontWeight: '500', color: Colors.text, marginTop: 12 },
  paragraph: { fontSize: 14, color: Colors.subtext, marginTop: 4 },
  examples: { marginTop: 12 },
  exampleBlock: { marginBottom: 8 },
  code: { fontFamily: 'monospace', backgroundColor: '#1B2440', color: '#22D3EE', padding: 4 },
  explanation: { fontSize: 13, color: Colors.subtext, marginTop: 2 },
  navigation: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  navButton: { backgroundColor: Colors.primary, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
  navButtonText: { color: Colors.buttonText, fontSize: 14 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: Colors.text },
});
