import { View, Text,Pressable, StyleSheet ,Platform } from 'react-native'
import React from 'react'

const CatagoryGridCard = ({title,color,onpressbutton}) => {
  return (
    <View style={styles.griditem}>
      <Pressable style={({pressed})=>[styles.pressbutton,pressed ? styles.iospress : null ]} android_ripple={{color:'#cccc'}} onPress={onpressbutton} >
        <View style={[styles.innercontainer, {backgroundColor:color}]}>
            <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  )
}

export default CatagoryGridCard

const styles = StyleSheet.create({
    griditem:{
        flex:1,
        margin:16,
        height:150,
        borderRadius:8,
        elevation:4,
        marginTop:50,
        backgroundColor:'white',
        shadowColor:'black',
        shadowOffset:{width:1,height:2},
        shadowOpacity:0.7,
        shadowRadius:9,
        overflow:Platform.OS==='android'?'hidden':'visible',

    },
    iospress:{
        opacity:0.7
    },
    pressbutton:{
        flex:1
    },
    innercontainer:{
        flex:1,
        padding:16,
        justifyContent:'center',
        borderRadius:8,
        alignItems:'center'
    },
    title:{
        fontSize:20,
        fontWeight:'bold'
    }


})