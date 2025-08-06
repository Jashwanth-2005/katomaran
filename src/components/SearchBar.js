import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color="#A9A9B0" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder="search now....."
          placeholderTextColor="#000000"
        />
        <Ionicons name="options" size={20} color="#A9A9B0" style={styles.filterIcon} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 28,
    marginTop: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 40,
    borderWidth: 0.2,
    borderColor: '#000000',
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
  },
  filterIcon: {
    marginLeft: 10,
  },
});

export default SearchBar;
