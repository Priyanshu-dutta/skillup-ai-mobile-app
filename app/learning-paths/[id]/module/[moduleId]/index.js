// app/learning-paths/[id]/module/[moduleId]/index.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { learningContent } from '../../../../data/learningContent';
import { markLessonCompleted } from '../../../../utils/learningProgress';
import Colors from '../../../../constants/colors';

export default function ModuleScreen() {
  const { id, moduleId } = useLocalSearchParams(); // id = pathId
  const router = useRouter();
  const [module, setModule] = useState(null);

  useEffect(() => {
    const pathData = learningContent[id];
    if (pathData) {
      const mod = pathData.modules.find((m) => m.id === moduleId);
      setModule(mod);
    }
  }, [id, moduleId]);

  if (!module) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Module not found.</Text>
      </View>
    );
  }

  const openLesson = (lessonId) => {
    router.push({ pathname: `/learning-paths/${id}/module/${moduleId}/lesson/${lessonId}` });
  };

  // Simple completion handler (mark lesson completed when opened)
  const handleLessonPress = async (lesson) => {
    await markLessonCompleted(id, moduleId, lesson.id);
    openLesson(lesson.id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{module.title}</Text>
      <Text style={styles.description}>{module.description}</Text>
      <FlatList
        data={module.lessons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.lessonItem} onPress={() => handleLessonPress(item)}>
            <Text style={styles.lessonTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  title: { fontSize: 22, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  description: { fontSize: 14, color: Colors.subtext, marginBottom: 12 },
  list: { paddingBottom: 20 },
  lessonItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  lessonTitle: { fontSize: 16, color: Colors.text },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: Colors.text },
});
