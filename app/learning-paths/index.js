// app/learning-paths/index.js
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, X, Sparkles, Filter, ArrowLeft } from 'lucide-react-native';
import { useLearningPaths } from '../../hooks/useLearningPaths';
import LearningPathCard from '../../components/learning/LearningPathCard';
import Colors from '../../constants/colors';
import Typography, { BorderRadius, Spacing } from '../../constants/typography';

export default function LearningPathsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { paths, loading, refresh } = useLearningPaths();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const categories = ['All', 'Programming', 'AI & Data', 'Professional Skills'];
  const difficulties = ['All', 'Beginner', 'Intermediate'];

  const filteredPaths = useMemo(() => {
    return paths.filter((lp) => {
      const matchSearch =
        lp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lp.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCat =
        selectedCategory === 'All' || lp.category === selectedCategory;
      const matchDiff =
        selectedDifficulty === 'All' || lp.difficulty === selectedDifficulty;
      return matchSearch && matchCat && matchDiff;
    });
  }, [paths, searchQuery, selectedCategory, selectedDifficulty]);

  const featuredPath = useMemo(() => {
    return paths.find((p) => p.recommended) || paths[0];
  }, [paths]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Learning Paths</Text>
          <Text style={styles.headerSubtitle}>
            Structured skill roadmaps & certifications
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={18} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search skills, roadmaps..."
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color={Colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Category Pills */}
      <View style={styles.filterSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                selectedCategory === cat && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === cat && styles.categoryChipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Difficulty Pills */}
      <View style={styles.difficultySection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {difficulties.map((diff) => (
            <TouchableOpacity
              key={diff}
              style={[
                styles.diffChip,
                selectedDifficulty === diff && styles.diffChipActive,
              ]}
              onPress={() => setSelectedDifficulty(diff)}
            >
              <Text
                style={[
                  styles.diffChipText,
                  selectedDifficulty === diff && styles.diffChipTextActive,
                ]}
              >
                {diff}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Learning Paths List */}
      <FlatList
        data={filteredPaths}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LearningPathCard path={item} />}
        contentContainerStyle={styles.listContent}
        onRefresh={refresh}
        refreshing={loading}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          selectedCategory === 'All' &&
          selectedDifficulty === 'All' &&
          !searchQuery &&
          featuredPath ? (
            <View style={styles.featuredWrapper}>
              <View style={styles.sectionHeaderRow}>
                <Sparkles size={16} color="#22D3EE" />
                <Text style={styles.sectionHeaderText}>Featured Roadmap</Text>
              </View>
              <LearningPathCard path={featuredPath} />
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionHeaderText}>All Learning Paths</Text>
              </View>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Filter size={40} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No Learning Paths Found</Text>
            <Text style={styles.emptySub}>
              Try adjusting your search query or reset active filters.
            </Text>
            <TouchableOpacity style={styles.resetBtn} onPress={resetFilters}>
              <Text style={styles.resetBtnText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  headerLeft: {
    marginBottom: Spacing.xs,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  searchContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xs,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: Colors.text,
    fontSize: Typography.sizes.sm,
    padding: 0,
  },
  filterSection: {
    marginTop: Spacing.xs,
  },
  difficultySection: {
    marginTop: 4,
    marginBottom: Spacing.xs,
  },
  filterScroll: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.xs,
    paddingVertical: 4,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
    fontWeight: Typography.weights.semibold,
  },
  diffChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  diffChipActive: {
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
  },
  diffChipText: {
    fontSize: 10,
    color: Colors.textMuted,
  },
  diffChipTextActive: {
    color: '#22D3EE',
    fontWeight: Typography.weights.semibold,
  },
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.xs,
  },
  featuredWrapper: {
    marginBottom: Spacing.xs,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  sectionHeaderText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  emptySub: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
    maxWidth: 240,
  },
  resetBtn: {
    marginTop: Spacing.md,
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.md,
  },
  resetBtnText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
});
