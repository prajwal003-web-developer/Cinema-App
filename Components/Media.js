import { View, Text, StyleSheet, FlatList } from 'react-native';
import React from 'react';
import MediaCard from './MovieBox';


const MediaSection = ({ title, data = [], type }) => {
  if (!data.length) return null;

  return (
    <View style={styles.container}>
      {/* Section title */}
      <Text style={styles.heading}>{title}</Text>

      {/* Horizontal list of cards */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <MediaCard item={item} type={type} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },
  heading: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
    marginTop:10,
    marginLeft: 2,
  },
});

export default MediaSection;
