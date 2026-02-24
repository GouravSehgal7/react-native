import { View, Text,FlatList } from 'react-native'
import React from 'react'
import { CATEGORIES } from '../data/dummy-data'
import CatagoryGridCard from '../components/CatagoryGridCard'
import 'react-native-gesture-handler';




const CatagoriesScreen = ({navigation}) => {
    function rendercatagorydata(itemdata){
        function presshandler(){
            navigation.navigate('MealOverView',{
                categoryid:itemdata.item.id,

            });
        }
        return (
        <CatagoryGridCard title={itemdata.item.title} color={itemdata.item.color} onpressbutton={presshandler}/>
        );
    }
  return (
    <FlatList 
    data={CATEGORIES}
    keyExtractor={(itemdata)=> itemdata.id}
    renderItem={rendercatagorydata}
    numColumns={2}
    />

  )
}

export default CatagoriesScreen