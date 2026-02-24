import { View, Text,Image } from 'react-native'
import React from 'react'
import { Redirect, Tabs } from 'expo-router'
import { icons } from '../../constants'

const TabIcon = ({icon ,color,name,focused})=>{
  return (
    <View className="flex justify-center items-center">
      <Image 
      source={icon}
      resizeMode='contain'
      tintColor={color}
      className="w-6 h-6"
      />
      <Text
      className={`${focused ? '  font-semibold' : ' font-normal'} text-[2vh]`} style={{color:color}}
      >{name}
      </Text >
    </View>
  )
}

const TabLayout = () => {
  return (
<>
<Tabs
screenOptions={{
  tabBarShowLabel:false,
  tabBarActiveTintColor:"#FFA001",
  tabBarInactiveTintColor:"#CDCDE0",
  tabBarStyle:{
    backgroundColor:"#161622",
    borderTopWidth:1,
    borderTopColor:"#FFA001",
    padding:5,
    height:70
  }
}}
>
  <Tabs.Screen
  name='Home'
  options={{
    headerShown:false,
    title:"Home",
    tabBarIcon:({color,focused})=>(
      <TabIcon icon={icons.home} color={color} name="Home"  focused={focused}/>
    )
  }}
  />
  <Tabs.Screen
  name='Create'
  options={{
    headerShown:false,
    title:"Create",
    tabBarIcon:({color,focused})=>(
      <TabIcon icon={icons.plus} color={color} name="Create"  focused={focused}/>
    )
  }}
  />
  <Tabs.Screen
  name='Bookmark'
  options={{
    headerShown:false,
    title:"Bookmark",
    tabBarIcon:({color,focused})=>(
      <TabIcon icon={icons.bookmark} color={color} name="Bookmark"  focused={focused}/>
    )
  }}
  />
  <Tabs.Screen
  name='Profile'
  options={{
    headerShown:false,
    title:"Profile",
    tabBarIcon:({color,focused})=>(
      <TabIcon icon={icons.profile} color={color} name="Profile"  focused={focused}/>
    )
  }}
  />
</Tabs>
</>
  )
}

export default TabLayout