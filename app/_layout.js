import { SafeAreaView } from 'react-native-safe-area-context';
import { Slot } from 'expo-router';
import HeadOf from '../Components/HeadOf';
import Bottom from '../Components/Bottom';
import { useEffect, useState } from 'react';
import Loading from '../Components/Loading';
import { useDbStore } from '../Store';
import api from '../Components/api';
import { ScrollView, Text, View } from 'react-native';

const Layout = () => {
  const [LoadingData, setLoading] = useState(true);
  const { setData } = useDbStore();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        // Movie categories
        const trendingMovies = api.get('/trending/movie/week');
        const nowPlayingMovies = api.get('/movie/now_playing?language=en-US&page=1');
        const horrorMovies = api.get('/discover/movie?with_genres=27&language=en-US&page=1'); // 27 = horror genre

        // TV categories
        const trendingTV = api.get('/trending/tv/week');
        const airingTodayTV = api.get('/tv/airing_today?language=en-US&page=1');
        const horrorTV = api.get('/tv/popular?language=en-US&page=1'); // 27 = horror TV

        // Fetch all in parallel
        const [
          trendingMoviesRes,
          nowPlayingMoviesRes,
          horrorMoviesRes,
          trendingTVRes,
          airingTodayTVRes,
          horrorTVRes
        ] = await Promise.all([
          trendingMovies,
          nowPlayingMovies,
          horrorMovies,
          trendingTV,
          airingTodayTV,
          horrorTV
        ]);

        // Set data in store as object
        setData({
          movies: {
            trending: trendingMoviesRes.data.results,
            nowPlaying: nowPlayingMoviesRes.data.results,
            horror: horrorMoviesRes.data.results,
          },
          tv: {
            trending: trendingTVRes.data.results,
            airingToday: airingTodayTVRes.data.results,
            popular: horrorTVRes.data.results,
          }
        });

      } catch (err) {
        console.error("Error fetching home data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
      {LoadingData ? <Loading /> : <>
        <HeadOf />
       
        <ScrollView>
           <Slot />
           <View style={{padding:10, paddingVertical:60}}>
            <Text style={{textAlign:"center", fontSize:14,  color:"pink"}}>
                Made By Pajwal Neupane| With Love
            </Text>
           </View>
        </ScrollView>
       
        <Bottom />
      </>}
    </SafeAreaView>
  );
};

export default Layout;
