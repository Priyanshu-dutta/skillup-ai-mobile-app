// app/learning-paths/[id]/module/[moduleId]/lesson/[lessonId].js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { learningContent } from '../../../../../../data/learningContent';
import { markLessonCompleted } from '../../../../../../utils/learningProgress';
import Colors from '../../../../../../constants/colors';

export default function LessonScreen() {
  const { id, moduleId, lessonId } = useLocalSearchParams();
  const router = useRouter();
  const [lesson, setLesson] = useState(null);
  const [moduleLessons, setModuleLessons] = useState([]);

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
