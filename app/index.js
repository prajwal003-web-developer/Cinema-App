import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { useDbStore } from '../Store'
import HomeHead from '../Components/HomeHead'
import MediaSection from '../Components/Media'

const index = () => {

  const myData = useDbStore(p=>p.data)
  
  return (
        <ScrollView>
            <HomeHead type={'movie'} movie={myData.movies.trending[Math.floor(Math.random()*10)]}/>
            <MediaSection title={'Trendings Movies'} type={'movie'} data={myData.movies.trending} />
            <MediaSection title={'Trendings TV'} type={'tv'} data={myData.tv.trending} />
            <MediaSection title={'NowPlaying Movies'} type={'movie'} data={myData.movies.nowPlaying} />
            <MediaSection title={'NowPlaying TV'} type={'tv'} data={myData.tv.airingToday} />
            <MediaSection title={'Horror Movies'} type={'movie'} data={myData.movies.horror} />
            <MediaSection title={'Popular TV'} type={'tv'} data={myData.tv.popular} />
        </ScrollView>
  )
}

export default index