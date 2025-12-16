import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import api from '../../../Components/api';
import MediaCard from '../../../Components/MovieBox';
import MediaSection from '../../../Components/Media';

const SearchPage = () => {
  const { query } = useLocalSearchParams();

  const [movies, setMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) return;

    setLoading(true);

    api
      .get('/search/multi', {
        params: {
          query,
          include_adult: false,
          language: 'en-US',
          page: 1,
        },
      })
      .then(res => {
        const results = res.data.results || [];

        const movieResults = results.filter(
          item => item.media_type === 'movie'
        );

        const tvResults = results.filter(
          item => item.media_type === 'tv'
        );

        setMovies(movieResults);
        setTvShows(tvResults);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [query]);

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="white"
        style={{ marginTop: 50 }}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Results for "{query}"
      </Text>

      {/* 🎬 MOVIES */}
      <Text style={styles.sectionTitle}>Movies</Text>
      {movies.length === 0 ? (
        <Text style={styles.emptyText}>No movies found</Text>
      ) : (
       <MediaSection title={""} type={"movie"} data={movies}/>
      )}

      {/* 📺 TV SHOWS */}
      <Text style={styles.sectionTitle}>TV Shows</Text>
      {tvShows.length === 0 ? (
        <Text style={styles.emptyText}>No TV shows found</Text>
      ) : (
        <MediaSection title={''} type={'tv'} data={tvShows}/>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: 'black',
    flex: 1,
  },
  heading: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
  },
  emptyText: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 12,
  },
  row: {
    justifyContent: 'space-between',
  },
});

export default SearchPage;
