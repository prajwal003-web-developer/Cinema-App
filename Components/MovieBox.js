import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import React from 'react';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

const MediaCard = ({ item, type }) => {
  const router = useRouter();

  if (!item) return null;

  const imageUrl = `${IMAGE_BASE}${item.poster_path}`;

  const goToDetails = () => {
    router.push(`/details/${type}/${item.id}`);
  };

  return (
    <Pressable onPress={goToDetails}>
      <ImageBackground
        source={{ uri: imageUrl }}
        style={styles.card}
        imageStyle={styles.image}
      >
        {/* Dark overlay */}
        <View style={styles.overlay} />

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title || item.name}
          </Text>
          <Text style={styles.des} numberOfLines={3}>
            {item.overview || item.description}
          </Text>

         
        </View>
      </ImageBackground>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 200,
    height: 140,
    marginRight: 12,
    justifyContent: 'flex-end',
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    borderRadius: 8,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  content: {
    padding: 4,
    paddingBottom:6,
    backgroundColor:'#11111133'
  },
  title: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },
  button: {
    marginTop: 6,
    backgroundColor: '#fdfdfdcb',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    width:100
  },
  buttonText: {
    color: 'black',
    fontSize: 12,
    fontWeight: '600',
    textAlign:"center"
  },
  des:{
    fontSize:10,
    color:"#e0dadac5"
  }
});

export default MediaCard;
