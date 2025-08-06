import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TaskItem = ({ task }) => {
  const getIconName = (iconType) => {
    switch (iconType) {
      case 'fitness':
        return 'fitness';
      case 'desktop':
        return 'desktop';
      case 'color-palette':
        return 'color-palette';
      default:
        return 'checkmark-circle';
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${task.color}BF` }]}>
        <Ionicons name={getIconName(task.icon)} size={26} color="#FFFFFF" />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.completed}>{task.completed}</Text>
      </View>
      <View style={[styles.countContainer, { borderColor: task.color }]}>
        <Text style={[styles.count, { color: '#595353' }]}>{task.count}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 23,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '400',
    color: '#000000',
    marginBottom: 4,
  },
  completed: {
    fontSize: 12,
    fontWeight: '600',
    color: '#AAAAAA',
  },
  countContainer: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.34)',
  },
  count: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default TaskItem;
