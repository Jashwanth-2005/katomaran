import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import StatusBarComponent from './StatusBarComponent';

const Header = () => {
  return (
    <View style={styles.container}>
      <StatusBarComponent />
      <View style={styles.headerContent}>
        <View style={styles.leftSection}>
          <Text style={styles.greeting}>Hello!</Text>
          <Text style={styles.name}>Jazz !</Text>
        </View>
        <Image
          source={{ uri: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-08-06/1GQyX140Qu.png' }}
          style={styles.profileImage}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 44,
    paddingHorizontal: 28,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  leftSection: {
    flex: 1,
  },
  greeting: {
    fontSize: 23,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: -0.29,
  },
  name: {
    fontSize: 40,
    fontWeight: '400',
    color: '#FFFFFF',
    letterSpacing: -0.27,
    marginTop: 8,
  },
  profileImage: {
    width: 72,
    height: 67,
    borderRadius: 10,
  },
});

export default Header;
