import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TaskItem from './TaskItem';

const TaskSection = () => {
  const tasks = [
    {
      id: 1,
      title: 'HIT THE GYM',
      completed: '3 completed',
      color: '#2BD2AB',
      icon: 'fitness',
      count: 2,
    },
    {
      id: 2,
      title: 'DEVELOP JAVA SKILLS',
      completed: '0 completed',
      color: '#7676D1',
      icon: 'desktop',
      count: 1,
    },
    {
      id: 3,
      title: 'UI&UX DESIGNING',
      completed: '5 completed',
      color: '#FB6617',
      icon: 'color-palette',
      count: 3,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Task</Text>
      <View style={styles.taskList}>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 52,
    borderTopRightRadius: 52,
    marginTop: 40,
    paddingTop: 27,
    paddingHorizontal: 28,
    minHeight: 400,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#343434',
    marginBottom: 30,
  },
  taskList: {
    flex: 1,
  },
});

export default TaskSection;
