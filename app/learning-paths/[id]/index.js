// app/learning-paths/[id]/index.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLearningPaths } from '../../../hooks/useLearningPaths';
import { ProgressBar } from '../../../components/ProgressBar'; // assume exists
import Colors from '../../../constants/colors';

export default function LearningPathDetailScreen() {
  const { id } = useLocalSearchParams();
  const { paths, loading, refresh } = useLearningPaths();
  const router = useRouter();
  const path = paths.find((p) => p.id === id);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Loading…</Text>
      </View>
    );
  }
  if (!path) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Path not found.</Text>
      </View>
    );
  }

  const handleStart = () => {
    // For now simply navigate to a placeholder module screen
    router.push({ pathname: `/learning-paths/${path.id}/module/1` });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{path.title}</Text>
      <Text style={styles.description}>{path.description}</Text>
      <View style={styles.progressWrap}>
        <Text style={styles.progressLabel}>Progress: {path.progress || 0}%</Text>
        <ProgressBar progress={path.progress || 0} height={8} color={Colors.primary} />
      </View>
      <TouchableOpacity style={styles.startButton} onPress={handleStart}>
        <Text style={styles.startButtonText}>Start Learning</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16 },
  title: { fontSize: 24, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  description: { fontSize: 14, color: Colors.subtext, marginBottom: 16 },
  progressWrap: { marginVertical: 16 },
  progressLabel: { fontSize: 14, color: Colors.text, marginBottom: 4 },
  startButton: { backgroundColor: Colors.primary, paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  startButtonText: { color: Colors.buttonText, fontSize: 16, fontWeight: '500' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: Colors.text },
});
