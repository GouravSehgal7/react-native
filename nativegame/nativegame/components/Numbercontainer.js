import { View, Text, StyleSheet,Dimensions } from 'react-native'
import React from 'react'

const Numbercontainer = ({children}) => {
  return (
    <View style = {styles.container}>
      <Text style = {styles.numbertext}>{children}</Text>
    </View>
  )
}

export default Numbercontainer

const devicewidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    container:{
        borderWidth:4,
        borderColor:'black',
        padding:devicewidth < 330 ? 12 :22,
        margin:devicewidth < 330 ? 12 :24,
        borderRadius:8,
        alignItems:'center',
        justifyContent:'center'

    },
    numbertext:{
        color:'black',
        fontSize:36,
        fontWeight:24
    }
})