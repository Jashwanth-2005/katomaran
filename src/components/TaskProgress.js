import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TaskProgress = () => {
  const tasks = [
    {
      id: 1,
      title: 'Design',
      completed: '75% completed',
      color: '#2BD2AB',
      icon: 'brush',
    },
    {
      id: 2,
      title: 'Meeting',
      completed: '80% completed',
      color: '#7676D1',
      icon: 'people',
    },
    {
      id: 3,
      title: 'Learning',
      completed: '35% completed',
      color: '#FB6617',
      icon: 'school',
    },
  ];

  return (
    <View style={styles.container}>
      {tasks.map((task) => (
        <View key={task.id} style={styles.taskItem}>
          <View style={[styles.iconContainer, { backgroundColor: `${task.color}BF` }]}>
            <Ionicons name={task.icon} size={26} color="#FFFFFF" />
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>{task.title}</Text>
            <Text style={styles.completed}>{task.completed}</Text>
          </View>
          <View style={[styles.progressIndicator, { borderColor: task.color }]} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 52,
    borderTopRightRadius: 52,
    marginTop: 30,
    paddingTop: 27,
    paddingHorizontal: 31,
    paddingBottom: 20,
  },
  taskItem: {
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
    fontSize: 19,
    fontWeight: '600',
    color: '#343434',
    marginBottom: 4,
  },
  completed: {
    fontSize: 12,
    fontWeight: '600',
    color: '#AAAAAA',
  },
  progressIndicator: {
    width: 21,
    height: 21,
    borderRadius: 5,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.34)',
  },
});

export default TaskProgress;
