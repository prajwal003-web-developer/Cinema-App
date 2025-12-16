import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  Linking,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import api from '../../../../Components/api';


const { width } = Dimensions.get('window');
const IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

const Details = () => {
  const { type, id } = useLocalSearchParams();


  const [details, setDetails] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [seasons, setSeasons] = useState([]);

  const [Loading, setLoading] = useState(false)

 const [ServerCountAll, setServerCountAll] = useState(2)

const [server, setServer] = useState(1); // default server = 1


  useEffect(() => {
    setLoading(true)
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const detailRes = await api.get(`/${type}/${id}`);
      const creditRes = await api.get(`/${type}/${id}/credits`);
      const videoRes = await api.get(`/${type}/${id}/videos`);

      const rs = await fetch('https://player-movie.vercel.app/api/number')

      const numbersCount = await rs.json()

      setServerCountAll(parseInt(numbersCount.numbers))
     

      const ytTrailer = videoRes.data.results.find(
        v => v.site === 'YouTube' && v.type === 'Trailer'
      );

      setDetails(detailRes.data);
      setCast(creditRes.data.cast.slice(0, 10));
      setTrailer(ytTrailer);

      if (type === 'tv') {
        setSeasons(detailRes.data.seasons || []);
      }
    } catch (err) {
      console.log(err);
    }
    finally{
      setLoading(false)
    }
  };

  const router = useRouter()

  const HandlePlay = (season=1, episode=1)=>{
    router.push({
      pathname:'/player',
      params:{
        id:id,
        type:type,
        season:type=='tv'?season:null,
        episode:type=='tv'?episode:null,
        server:server
      }
    })
  }

  if (!details) return null;

  if (Loading) {
      return (
        <ActivityIndicator
          size="large"
          color="white"
          style={{ marginTop: 50 }}
        />
      );
    }

  return (
    <ScrollView style={styles.container}>
      {/* Poster */}
      <Image
        source={{ uri: `${IMAGE_BASE}${details.poster_path}` }}
        style={styles.poster}
      />

      {/* Buttons */}
      <View style={styles.btnRow}>
        <Pressable onPress={()=>{
          HandlePlay(1,1)
        }} style={styles.playBtn}>
          <Text style={styles.playText}>▶ Play</Text>
        </Pressable>

        {trailer && (
          <Pressable
            style={styles.trailerBtn}
            onPress={() =>
              Linking.openURL(`https://www.youtube.com/watch?v=${trailer.key}`)
            }
          >
            <Text style={styles.trailerText}>🎬 Watch Trailer</Text>
          </Pressable>
        )}
      </View>


      <View style={styles.serverRow}>
  <Text style={styles.serverLabel}>Server</Text>

  <View style={styles.serverList}>
    {Array.from({length:ServerCountAll}).map((_,i) => (
      <Pressable
        key={i}
        onPress={() => setServer(i+1)}
        style={[
          styles.serverBtn,
          server === i+1 && styles.serverActive,
        ]}
      >
        <Text
          style={[
            styles.serverText,
            server === i+1 && styles.serverTextActive,
          ]}
        >
          Server {i+1}
        </Text>
      </Pressable>
    ))}
  </View>
</View>

      {/* Title & overview */}
      <Text style={styles.title}>{details.title || details.name}</Text>
      <Text style={styles.overview}>{details.overview}</Text>

      {/* Cast */}
      <Text style={styles.sectionTitle}>Cast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {cast.map(actor => (
          <View key={actor.id} style={styles.castBox}>
            <Text style={styles.castName}>{actor.name}</Text>
          </View>
        ))}
      </ScrollView>

      {/* TV Seasons & Episodes */}
      {type === 'tv' && (
        <>
          <Text style={styles.sectionTitle}>Seasons</Text>

          {seasons.map((season,idx) => (
            <View key={season.id} style={styles.seasonBox}>
              <Text style={styles.seasonTitle}>
                {season.name} ({season.episode_count} Episodes)
              </Text>

              {[...Array(season.episode_count)].map((_, i) => (
                <View key={i} style={styles.episodeRow}>
                  <Text style={styles.episodeText}>
                    Episode {i + 1}
                  </Text>

                  <Pressable onPress={()=>{
                    HandlePlay(idx+1,i+1)
                  }} style={styles.episodePlay}>
                    <Text style={{ color: 'white' }}>▶</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          ))}

        </>
      )}
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 15,
  },
  poster: {
    width: width - 30,
    height: 420,
    borderRadius: 12,
    alignSelf: 'center',
  },
  btnRow: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },
  playBtn: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  playText: {
    color: 'black',
    fontWeight: 'bold',
  },
  trailerBtn: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  trailerText: {
    color: 'white',
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
  },
  overview: {
    color: '#ccc',
    marginTop: 10,
    lineHeight: 20,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 20,
    marginTop: 25,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  castBox: {
    backgroundColor: '#222',
    padding: 10,
    marginRight: 10,
    borderRadius: 6,
  },
  castName: {
    color: 'white',
    fontSize: 12,
  },
  seasonBox: {
    marginBottom: 20,
  },
  seasonTitle: {
    color: 'white',
    fontSize: 16,
    marginBottom: 10,
  },
  episodeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#222',
    padding: 10,
    borderRadius: 6,
    marginBottom: 6,
  },
  episodeText: {
    color: 'white',
  },
  episodePlay: {
    backgroundColor: '#444',
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  serverRow: {
  marginTop: 15,
},
serverLabel: {
  color: '#aaa',
  marginBottom: 6,
},
serverList: {
  flexDirection: 'row',
  gap: 10,
},
serverBtn: {
  paddingVertical: 8,
  paddingHorizontal: 14,
  backgroundColor: '#222',
  borderRadius: 6,
},
serverActive: {
  backgroundColor: 'white',
},
serverText: {
  color: 'white',
  fontSize: 13,
},
serverTextActive: {
  color: 'black',
  fontWeight: 'bold',
},

});


export default Details;
