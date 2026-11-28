import React, { useState } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchBar from '../../components/SearchBar';
import AssessmentCard from '../../components/AssessmentCard';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { Spacing, BorderRadius } from '../../constants/typography';
import { assessments, filterCategories } from '../../data/assessments';
import { useSearch } from '../../hooks/useSearch';

export default function AssessmentsScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { query, setQuery, filteredData: searchFiltered } = useSearch(assessments);

  // Apply both search and category filter
  const filteredAssessments = searchFiltered.filter((a) => {
    if (selectedCategory === 'All') return true;
    return a.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleAssessmentPress = (assessment) => {
    Alert.alert(
      assessment.title,
      `${assessment.description}\n\nDifficulty: ${assessment.difficulty}\nDuration: ${assessment.duration}\nQuestions: ${assessment.questions}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start Assessment', onPress: () => Alert.alert('Coming Soon', 'Assessment feature will be available soon!') },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        stickyHeaderIndices={[1]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Assessments</Text>
          <Text style={styles.subtitle}>
            Test your skills and track your growth
          </Text>
        </View>

        {/* Search + Filters (sticky) */}
        <View style={styles.stickyHeader}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search assessments..."
            style={styles.searchBar}
          />

          {/* Category Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContainer}
          >
            {filterCategories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.filterChip,
                  selectedCategory === cat && styles.filterChipActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterText,
                    selectedCategory === cat && styles.filterTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Results */}
        <Text style={styles.resultsText}>
          {filteredAssessments.length} {filteredAssessments.length === 1 ? 'assessment' : 'assessments'} found
        </Text>

        {/* Assessment Cards */}
        {filteredAssessments.map((assessment) => (
          <AssessmentCard
            key={assessment.id}
            assessment={assessment}
            onPress={handleAssessmentPress}
          />
        ))}

        {/* Empty State */}
        {filteredAssessments.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No assessments found</Text>
            <Text style={styles.emptySubtitle}>
              Try changing filters or search query
            </Text>
          </View>
        )}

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
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base,
  },
  title: {
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  stickyHeader: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  searchBar: {
    marginBottom: Spacing.md,
  },
  filtersContainer: {
    paddingBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  filterTextActive: {
    color: Colors.text,
  },
  resultsText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
  },
  emptyTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
  },
});
