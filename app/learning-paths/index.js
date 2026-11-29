// app/learning-paths/index.js
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useLearningPaths } from '../../hooks/useLearningPaths';
import { LearningPathCard } from '../../components/learning/LearningPathCard';
import { Text } from '../../components/Text'; // assume a Text component exists

export default function LearningPathsScreen() {
  const { paths, loading, refresh } = useLearningPaths();

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading learning paths…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={paths}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LearningPathCard path={item} />}
        contentContainerStyle={styles.listContent}
        onRefresh={refresh}
        refreshing={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1020' },
  listContent: { padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
