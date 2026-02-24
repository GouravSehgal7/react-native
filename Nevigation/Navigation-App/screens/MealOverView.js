import { View, Text, StyleSheet,FlatList } from 'react-native'
import React, { useLayoutEffect } from 'react'
import { MEALS,CATEGORIES } from '../data/dummy-data';
import MealItem from '../components/MealItem';


const MealOverView = ({ route,navigation }) => {
    function rendermeals(itemdata){
        return(
            <MealItem 
            id = {itemdata.item.id}
            title={itemdata.item.title} 
            imageurl={itemdata.item.imageUrl} 
            duration={itemdata.item.duration} 
            complexity={itemdata.item.complexity} 
            affordability={itemdata.item.affordability}
            />
        )
    }

    const catid = route.params.categoryid;
    // we can also use useroute which give us all the information related to ruting scrren even if it is not a screen components
  
    const displaymeal = MEALS.filter((mealitem)=>{
        return mealitem.categoryIds.indexOf(catid)>=0;
    })


    
    useLayoutEffect(() => {
        const categorytitle = CATEGORIES.find((category)=>category.id === catid).title;
        navigation.setOptions({
        title:categorytitle
    })
    }, [catid,navigation])
    




  
    return (
    <View style={styles.container} >
        <FlatList data={displaymeal} keyExtractor={(mealid)=>mealid.id} renderItem={rendermeals}/>
    </View>
  )
}

export default MealOverView

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:16,
    }
})