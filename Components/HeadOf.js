import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const HeadOf = () => {
    const [Search, setSearch] = useState('')

    const router = useRouter()
  return (
    <View style={styles.navbar}>
      {/* Logo / Title */}
      <Text style={styles.title}>CINEMA</Text>

     <View style={{flexDirection: 'row',alignItems: 'center',justifyContent: 'space-between',backgroundColor: '#111',
    borderRadius: 8,}}>
        <TextInput
        value={Search}
        onChangeText={setSearch}
        placeholder="Search movies..."
        placeholderTextColor="#888"
        style={styles.search}
      />
      <Pressable onPress={()=>{
        if(Search !== '' ){
          router.navigate(`/search/${Search}`)
          setSearch('')
        }
      }} style={styles.press}>
       <Ionicons name='search' size={20} color={'gray'}/>
      </Pressable>
     </View>
    </View>
  );
};

export default HeadOf;


const styles = StyleSheet.create({
  navbar: {
    height: 60,
    backgroundColor: '#000',
    paddingHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 100,
    borderBottomWidth: 1,
  borderBottomColor: '#333',
  },

  title: {
    color: '#85070dff', // Netflix red style
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  search: {
    width: 200,
    height: 38,
    paddingHorizontal: 12,
    color: '#bea9a9ff',
    fontSize: 14,
  },
  press:{
    padding:5,
  }
});
