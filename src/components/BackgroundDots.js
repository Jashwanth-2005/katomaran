import React from 'react';
import { View, StyleSheet } from 'react-native';

const BackgroundDots = () => {
  const dots = Array.from({ length: 50 }, (_, i) => i);

  return (
    <View style={styles.container}>
      {dots.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            {
              top: Math.random() * 600 + 100,
              right: Math.random() * 200 + 20,
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 200,
    height: '100%',
  },
  dot: {
    position: 'absolute',
    width: 8.2,
    height: 8.2,
    borderRadius: 4.1,
    backgroundColor: 'rgba(203, 223, 238, 0.18)',
  },
});

export default BackgroundDots;
