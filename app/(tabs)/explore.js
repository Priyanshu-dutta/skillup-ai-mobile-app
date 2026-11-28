import React from 'react';
import { ScrollView, View, Text, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchBar from '../../components/SearchBar';
import CategoryCard from '../../components/CategoryCard';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { Spacing } from '../../constants/typography';
import { categories } from '../../data/categories';
import { useSearch } from '../../hooks/useSearch';

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { query, setQuery, filteredData } = useSearch(categories);

  const handleCategoryPress = (category) => {
    Alert.alert(
      category.title,
      `${category.assessmentCount} assessments available in ${category.title}.\n\n${category.description}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Explore Skills</Text>
          <Text style={styles.subtitle}>
            Discover new skills and grow your expertise
          </Text>
        </View>

        {/* Search */}
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search skill categories..."
          style={styles.searchBar}
        />

        {/* Results Count */}
        <Text style={styles.resultsText}>
          {filteredData.length} {filteredData.length === 1 ? 'category' : 'categories'} found
        </Text>

        {/* Categories */}
        {filteredData.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onPress={handleCategoryPress}
          />
        ))}

        {/* Empty State */}
        {filteredData.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No categories found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching with different keywords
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  header: {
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
  searchBar: {
    marginBottom: Spacing.base,
  },
  resultsText: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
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
