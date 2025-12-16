import { View, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';

const { width, height } = Dimensions.get('window');

const Player = () => {
  const { server = 1, id, type, season, episode } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);

  const myurl = 'https://player-movie.vercel.app/player';

  let playerUrl = '';
  if (type === 'movie') {
    playerUrl = `${myurl}?server=${server}&id=${id}&type=movie`;
  } else if (type === 'tv') {
    playerUrl = `${myurl}?server=${server}&id=${id}&type=tv&season=${season}&episode=${episode}`;
  }

  // ✅ Only allow your site
  const handleNavigation = (request) => {
    return request.url.startsWith(myurl);
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: playerUrl }}
        style={styles.webview}
        javaScriptEnabled
        domStorageEnabled
        allowsFullscreenVideo
        mediaPlaybackRequiresUserAction={false}

        onLoadEnd={() => setLoading(false)}
        onShouldStartLoadWithRequest={handleNavigation}
        onNavigationStateChange={(navState) => {
          if (!navState.url.startsWith(myurl)) {
            // Reset to allowed URL
            return false;
          }
        }}

        // Disable opening new windows / popups
        setSupportMultipleWindows={false}
      />

      {loading && (
        <ActivityIndicator
          size="large"
          color="white"
          style={styles.loader}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  webview: {
    width:"auto",
    height:height-300,
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
  },
});

export default Player;
