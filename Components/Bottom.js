import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const Bottom = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
     <Pressable onPress={()=>{
        router.navigate("/")
     }} style={styles.tab}>
        <Ionicons name='home-outline' color={'white'} size={25}/>
        <Text style={styles.label}>Home</Text>
     </Pressable>
     <Pressable
     onPress={()=>{
        router.navigate("/movies")
     }}
     style={styles.tab}>
        <Ionicons name='film-outline' color={'white'} size={25}/>
        <Text style={styles.label}>Movies</Text>
     </Pressable>
     <Pressable 
     onPress={()=>{
        router.navigate("/tv")
     }}
     style={styles.tab}>
        <Ionicons name='tv-outline' color={'white'} size={25}/>
        <Text style={styles.label}>Tv-Show</Text>
     </Pressable>
    </View>
  );
};

export default Bottom;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderTopColor: '#333',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    elevation: 6, // shadow Android
    shadowColor: '#000', // shadow iOS
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#fff',
    fontSize: 12,
    marginTop: 2,
  },
});
