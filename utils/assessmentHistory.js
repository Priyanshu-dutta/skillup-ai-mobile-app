// utils/assessmentHistory.js
// Helper functions for persisting assessment results locally
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'assessmentHistory';

export async function getHistory() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Failed to load assessment history', e);
    return [];
  }
}

export async function addEntry(entry) {
  try {
    const existing = await getHistory();
    // Prepend new entry
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing]));
  } catch (e) {
    console.warn('Failed to add assessment history entry', e);
  }
}
