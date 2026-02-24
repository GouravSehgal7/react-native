import {ScrollView, View, Image,Text,SafeAreaView, StatusBar } from 'react-native'
import React from 'react'
import { Redirect,router } from 'expo-router'



import { images } from '../constants'
import CustomeButton from '../Components/CustomeButton'

const App = () => {
  return (
    <>
    <StatusBar  barStyle="light-content" />
    <SafeAreaView className="h-full bg-zinc-800 ">

      <ScrollView contentContainerStyle={{height:"100%"}}>
        <View className = "flex items-center w-full h-full py-10">
          <Image 
          source={images.logo}
          resizeMode='contain'
          className="w-[135px] h-[90px]"
          />
          <Image 
          source={images.cards}
          resizeMode='contain'
          className="max-w-[380px] w-full h-[300px]"
          />
          <View className = " relative mb-6 ">
            <Text className = "text-3xl text-white font-bold text-center">Discover Endless Possibilities With {""}<Text className = "text-3xl text-yellow-600 font-bold text-center">Foodies</Text></Text>
            <Image source={images.path} className="w-28 h-3 absolute -right-1 -bottom-2"/>
          </View>
          <Text className=" text-sm text-white text-center ">Where Creativity Meets Inovation:
            Embarck on a journey of limitless exploration with foodies
          </Text>
          <CustomeButton
          
          title="Continue With Email"
          outercontainer="items-center"
          handlepress={()=>
            router.push('Signin')
          }
          textstyles = " text-white font-semibold text-lg  overflow-hidden"
          containerstyle = "w-[70%] mt-5  overflow-hidden bg-orange-500 min-h-[50px] justify-center items-center rounded-xl "
          />
        </View>
      </ScrollView>
    </SafeAreaView>
    </>

  )
}

export default App