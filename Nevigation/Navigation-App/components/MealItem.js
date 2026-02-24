import { View, Text,Pressable,Image,StyleSheet,Platform } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'



const MealItem = ( {id,title,imageurl,duration,affordability,complexity,onpressofmeal} ) => {


    const nevigation = useNavigation();
    function selectmealitem(){
        nevigation.navigate('MealDetails',{
            mealid:id
        })
    }


  return (
    <View style={styles.mealitem}>
        <Pressable android_ripple={{color:'#ccc'}} style={({pressed})=>pressed ? styles.iospress : null} onPress={selectmealitem}>
            <View style={styles.innercontainer}>
            <View>
                <Image style={styles.image} source={{uri:imageurl}}/>
                <Text style={styles.title}>{title}</Text>
            </View>
            <View style={styles.details}>
                <Text>{duration}</Text>
                <Text>{complexity.toUpperCase()}</Text>
                <Text>{affordability.toUpperCase()}</Text>
            </View>
            </View>
        </Pressable>

    </View>
  )
}

export default MealItem

const styles = StyleSheet.create({
    mealitem:{
        margin:16,
        borderRadius:7,
        backgroundColor:'white',
        overflow:'hidden',
        elevation:6,
        shadowColor:'black',
        shadowOffset:{width:1,height:2},
        shadowOpacity:0.7,
        shadowRadius:9,
        overflow:Platform.OS==='android'?'hidden':'visible',
    },
    image:{
        width:'100%',
        height:200,

    },
    iospress:{
        opacity:0.7
    },
    title:{
        fontSize:19,
        textAlign:'center',
        fontWeight:'bold',
        margin:7
    },
    details:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center',
        padding:7,
        gap:10,

    },
    innercontainer:{
        borderRadius:7,
    }

})