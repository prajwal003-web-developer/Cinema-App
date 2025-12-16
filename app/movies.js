import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import HomeHead from '../Components/HomeHead'
import { useDbStore } from '../Store'
import MediaSection from '../Components/Media'

const movies = () => {
   const myData = useDbStore(p=>p.data)
  return (
   <ScrollView>
            <HomeHead type={'movie'} movie={myData.movies.trending[Math.floor(Math.random()*10)]}/>
            <MediaSection title={'Trendings Movies'} type={'movie'} data={myData.movies.trending} />
            {/* <MediaSection title={'Trendings TV'} type={'movie'} data={myData.tv.trending} /> */}
            <MediaSection title={'NowPlaying Movies'} type={'movie'} data={myData.movies.nowPlaying} />
            {/* <MediaSection title={'NowPlaying TV'} type={'movie'} data={myData.tv.nowPlaying} /> */}
            <MediaSection title={'Horror Movies'} type={'movie'} data={myData.movies.horror} />
            {/* <MediaSection title={'Horror TV'} type={'movie'} data={myData.tv.horror} /> */}
        </ScrollView>
  )
}

export default movies