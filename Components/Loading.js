import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'

const Loading = () => {

    const [Count, setCount] = useState(1)
    const mytext = 'Loading | Please Wait'

    setTimeout(()=>{
        if(Count>=mytext.length +1){
            setCount(1)
        }else{
            setCount(p=>p+1)
        }
    },500)
    

    
  return (
    <View style={{
        width:"auto",
        height:600,
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    }}>
      <Text style={{color:"#ffff" , fontSize:30}}>{
        mytext.split('').slice(0,Count)}</Text>
    </View>
  )
}

export default Loading