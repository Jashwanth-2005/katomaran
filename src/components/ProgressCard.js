import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ProgressCard = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#3F4E99', '#874DBC', '#D14CDF']}
        start={{ x: 1.081, y: -0.078 }}
        end={{ x: -0.060, y: 1.256 }}
        style={styles.card}
      >
        <View style={styles.content}>
          <Ionicons name="checkmark-circle-outline" size={22} color="#E4E4E4" />
          <Text style={styles.text}>50% Progress have made</Text>
        </View>
        <Text style={styles.title}>You are on Track</Text>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 31,
    marginTop: 30,
  },
  card: {
    borderRadius: 15,
    padding: 22,
    minHeight: 90,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    color: '#E4E4E4',
    marginLeft: 12,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#FFFEFE',
  },
});

export default ProgressCard;
