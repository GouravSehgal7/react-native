import { View, Text } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import ManageExpanceScreen from './Screens/ManageExpanceScreen'
import RecentExpancesScreen from './Screens/RecentExpancesScreen'
import AllExpancesScreen from './Screens/AllExpancesScreen'
import { GlobleStyle } from './constants/styles'
import {Ionicons} from '@expo/vector-icons'
import IconButton from './Components/UI/IconButton'


const stack = createNativeStackNavigator();
const tabs = createBottomTabNavigator();

function Expenceoverview(){
  return  (
  <tabs.Navigator screenOptions={({navigation})=>({
    headerStyle:{ backgroundColor:GlobleStyle.colors.primary500},
    headerTintColor:'white',
    tabBarStyle:{backgroundColor:GlobleStyle.colors.primary500},
    tabBarActiveTintColor:GlobleStyle.colors.accent500,
    headerRight:({tintColor})=>{
      return(
        <IconButton 
        size={24} 
        icon="add" 
        color={tintColor} 
        onpress={()=>{
          navigation.navigate('ManageExpanceScreen')
        }}/>
      )
    }
  })}>
            <tabs.Screen 
            name='RecentExpancesScreen' 
            component={RecentExpancesScreen}
            options={{
              title:'Recent Expencess',
              tabBarLabel:'Recent Expencess',
              tabBarIcon:({color,size})=> <Ionicons name='hourglass' size={size} color={color}/>
            }}
            />
            <tabs.Screen 
            name='AllExpancesScreen' 
            component={AllExpancesScreen}
            options={{
              title:'All Expencess',
              tabBarLabel:'All Expencess',
              tabBarIcon:({color,size})=> <Ionicons name='calendar' size={size} color={color}/>
            }}
            />
           </tabs.Navigator>
           )
}

const App = () => {
  return (
    <>
    <StatusBar style='light'/>
    <NavigationContainer>
      <stack.Navigator screenOptions={{
        headerStyle:{backgroundColor:GlobleStyle.colors.primary500},
        headerTintColor:'white'
      }}>
        <stack.Screen
         name='Expenceoverview'
         component={Expenceoverview} 
         options={{headerShown:false}}
         
         />
        <stack.Screen name='ManageExpanceScreen' component={ManageExpanceScreen}  options={{
          presentation:'modal',
        }}/>
      </stack.Navigator>
    </NavigationContainer>

    </>
  )
}

export default App