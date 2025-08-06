import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import CategoryCard from './CategoryCard';

const CategorySection = () => {
  const categories = [
    {
      id: 1,
      title: 'Design',
      tasks: '5 Task',
      icon: 'brush',
      gradient: ['#FF3C6A', '#FF6489', '#FF91AB'],
    },
    {
      id: 2,
      title: 'Meeting',
      tasks: '1 Task',
      icon: 'people',
      gradient: ['#F09819', '#EECE4D', '#EDDE5D'],
    },
    {
      id: 3,
      title: 'Learning',
      tasks: '2 Task',
      icon: 'school',
      gradient: ['#00CD5E', '#9CBAFF'],
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Category</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    paddingLeft: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFEFE',
    marginBottom: 20,
  },
  scrollView: {
    marginRight: -28,
  },
  scrollContent: {
    paddingRight: 28,
  },
});

export default CategorySection;
