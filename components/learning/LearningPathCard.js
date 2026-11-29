// components/learning/LearningPathCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';

export const LearningPathCard = ({ path }) => {
  const router = useRouter();
  const handlePress = () => {
    router.push({ pathname: `/learning-paths/${path.id}` });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <View style={styles.header}>
        <Text style={styles.title}>{path.title}</Text>
        {path.recommended && <Text style={styles.recommended}>Recommended</Text>}
      </View>
      <Text style={styles.category}>{path.category}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {path.description}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.progress}>Progress: {path.progress || 0}%</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors['100'],
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: Colors['900'],
    fontSize: 16,
    fontWeight: '600',
  },
  recommended: {
    color: Colors['500'],
    fontSize: 12,
  },
  category: {
    color: Colors['400'],
    fontSize: 12,
    marginTop: 4,
  },
  description: {
    color: Colors['300'],
    fontSize: 13,
    marginTop: 6,
  },
  footer: {
    marginTop: 8,
  },
  progress: {
    color: Colors['600'],
    fontSize: 12,
  },
});
