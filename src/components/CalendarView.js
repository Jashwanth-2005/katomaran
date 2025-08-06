import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CalendarView = () => {
  const days = [
    { date: '19', day: 'Mon', isToday: false },
    { date: '20', day: 'Tue', isToday: false },
    { date: '21', day: 'Mon', isToday: true },
    { date: '22', day: 'Wed', isToday: false },
    { date: '23', day: 'Thu', isToday: false },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.calendarHeader}>
        {days.map((day, index) => (
          <View key={index} style={[styles.dayContainer, day.isToday && styles.todayContainer]}>
            <Text style={[styles.date, day.isToday && styles.todayText]}>{day.date}</Text>
            <Text style={[styles.dayName, day.isToday && styles.todayText]}>{day.day}</Text>
          </View>
        ))}
      </View>
      <View style={styles.chartContainer}>
        <View style={styles.chartArea}>
          {/* Chart visualization would go here */}
          <View style={styles.chartLine} />
          <View style={[styles.chartPoint, { top: 20, left: 50 }]} />
          <View style={[styles.chartPoint, { top: 80, left: 150, backgroundColor: '#FC8648' }]} />
          <View style={[styles.chartPoint, { top: 40, left: 250, backgroundColor: '#8C8CD8' }]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(239, 239, 239, 0.81)',
    paddingHorizontal: 31,
    paddingVertical: 20,
    minHeight: 300,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  dayContainer: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  todayContainer: {
    backgroundColor: 'rgba(6, 1, 67, 0.72)',
  },
  date: {
    fontSize: 19,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 5,
  },
  dayName: {
    fontSize: 19,
    fontWeight: '600',
    color: 'rgba(107, 107, 107, 0.79)',
  },
  todayText: {
    color: '#FFFBFB',
  },
  chartContainer: {
    flex: 1,
    position: 'relative',
  },
  chartArea: {
    flex: 1,
    position: 'relative',
  },
  chartLine: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#60DEC0',
  },
  chartPoint: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#60DEC0',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});

export default CalendarView;
