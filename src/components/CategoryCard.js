import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const CategoryCard = ({ category }) => {
  const getIconName = (iconType) => {
    switch (iconType) {
      case 'brush':
        return 'brush';
      case 'people':
        return 'people';
      case 'school':
        return 'school';
      default:
        return 'add';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={category.gradient}
        style={styles.card}
      >
        <View style={styles.iconContainer}>
          <Ionicons name={getIconName(category.icon)} size={33} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>{category.title}</Text>
        <View style={styles.taskInfo}>
          <View style={styles.dot} />
          <Text style={styles.taskCount}>{category.tasks}</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: 16,
  },
  card: {
    width: 119,
    height: 138,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  iconContainer: {
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  taskInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 4.5,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  taskCount: {
    fontSize: 13,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  addButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CategoryCard;
