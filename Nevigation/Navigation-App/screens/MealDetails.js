import { View, Text, Image,StyleSheet } from 'react-native'
import React from 'react'
import { MEALS } from '../data/dummy-data'


const MealDetails = ({ route }) => {

    const mealid = route.params.mealid

    const selectmeal = MEALS.find((meal)=>meal.id === mealid)

    return (
        <View>
            <View style= {styles.main}>
                <Image source={{ uri: selectmeal.imageUrl }}  style= {styles.image} />
                <View>
                    <Text style= {styles.text}>{selectmeal.title}</Text>
                </View>
                <View >
                {selectmeal.ingredients.map((ing,key)=><Text style= {styles.text} key={key}>{ing}</Text>)}
                </View>
                <View>
                {selectmeal.steps.map((stp,key)=><Text style= {styles.text} key={key}>{stp}</Text>)}
                </View>
                <View style= {styles.affordabilitysection}>
                <Text style= {styles.text}>{selectmeal.complexity}</Text>
                <Text style= {styles.text}>{selectmeal.affordability}</Text>
                <Text style= {styles.text}>{selectmeal.duration}min</Text>
                </View>

            </View>
        </View>
    )
}

export default MealDetails

const styles = StyleSheet.create({
text:{
    color:'white',
    fontWeight:'bold',
    fontSize:20,
},
image:{
    width:100,
    height:100,
    padding:10
},
affordabilitysection:{
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    gap:10
},
main:{
    padding:9
}
})