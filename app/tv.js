import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import HomeHead from '../Components/HomeHead'
import { useDbStore } from '../Store'
import MediaSection from '../Components/Media'

const tv = () => {
   const myData = useDbStore(p=>p.data)
  return (
    <ScrollView>
            <HomeHead type={'tv'} movie={myData.movies.trending[Math.floor(Math.random()*10)]}/>
            <MediaSection title={'Trendings TV'} type={'tv'} data={myData.tv.trending} />
           
            <MediaSection title={'NowPlaying TV'} type={'tv'} data={myData.tv.airingToday} />
           
            <MediaSection title={'Popular TV'} type={'tv'} data={myData.tv.popular} />
        </ScrollView>
  )
}

export default tv