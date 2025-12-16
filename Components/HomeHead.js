import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

const HomeHead = ({ movie, type }) => {
  if (!movie) return null;

  const imagePath = movie.backdrop_path || movie.poster_path;
  const imageUrl = `${IMAGE_BASE}${imagePath}`;

  const router = useRouter()

  const HandlePlay = ()=>{
    router.push({
      pathname:'/player',
      params:{
        id:movie.id,
        type:type,
        season:type=='tv'?1:null,
        episode:type=='tv'?1:null,
        server:1
      }
    })
  }

  return (
    <ImageBackground
      source={{ uri: imageUrl }}
      style={styles.container}
      resizeMode="cover"
      imageStyle={styles.image} // center focus
    >
      {/* Dark overlay */}
      <View style={styles.overlayBg} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          {movie.title || movie.name}
        </Text>

        <Text style={styles.overview} numberOfLines={2}>
          {movie.overview}
        </Text>

        {/* ▶ Play Button */}
        <Pressable onPress={HandlePlay} style={styles.playBtn} >
          <Text style={styles.playText}>▶ Play</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: 320,
    justifyContent: 'flex-end',
  },
  image: {
    alignSelf: 'center',
  },
  overlayBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  content: {
    padding: 10,
  },
  title: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  overview: {
    color: '#ddd',
    fontSize: 14,
    marginVertical: 10,
  },
  playBtn: {
    backgroundColor: '#c0b9b9f1',
    width:180,
    alignSelf: 'flex-start',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  playText: {
    color: '#0f0f0fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign:'center'
  },
});

export default HomeHead;
