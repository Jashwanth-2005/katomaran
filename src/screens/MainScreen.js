import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CategorySection from '../components/CategorySection';
import TaskSection from '../components/TaskSection';
import FloatingButton from '../components/FloatingButton';
import BackgroundDots from '../components/BackgroundDots';

const MainScreen = ({ onNavigate }) => {
  return (
    <LinearGradient
      colors={['#EA52F8', '#7A5CFB', '#3C8AFF']}
      start={{ x: 0.115, y: 0.554 }}
      end={{ x: 1.201, y: -0.127 }}
      style={styles.container}
    >
      <BackgroundDots />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Header />
        <SearchBar />
        <CategorySection />
        <TaskSection />
      </ScrollView>
      <FloatingButton onPress={() => console.log('Add task')} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
});

export default MainScreen;
