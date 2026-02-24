import { View, Text,Pressable,StyleSheet, TextBase } from 'react-native'
import React from 'react'
import { GlobleStyle } from '../../constants/styles'
import { getformatteddate } from '../../utils/date'
import { useNavigation } from '@react-navigation/native'



const ExpenceItem = ({id,amount,date,description}) => {

    const navigation = useNavigation();
    function expencepresshandler(){
        navigation.navigate('ManageExpanceScreen',{
            expenceid:id
        })
    }

  return (
      <Pressable onPress={expencepresshandler} style={({pressed})=> pressed && styles.pressed}>
        <View style={styles.expenceitem}>
        <View >
            <Text style={[styles.textbase,styles.description]}>{description}</Text>
            <Text style={styles.textbase}>{getformatteddate(date)}</Text>
        </View>
        <View style={styles.amountcontainer}>
            <Text style={styles.amount}>
                {amount.toFixed(2)}
            </Text>
        </View>
        </View>
      </Pressable>

  )
}

export default ExpenceItem

const styles = StyleSheet.create({
    pressed:{
        opacity:0.5
    },
    expenceitem:{
        padding:12,
        marginVertical:7,
        backgroundColor:GlobleStyle.colors.primary500,
        flexDirection:'row',
        justifyContent:'space-between',
        borderRadius:8,
        elevation:6,
        shadowColor:GlobleStyle.colors.gray500,
        shadowOffset:{width:2,height:3},
        shadowOpacity:0.7,
        shadowRadius:5,

    },
    textbase:{
        color:GlobleStyle.colors.primary50
    },
    description:{
        fontSize:17,
        fontWeight:'bold',
        marginBottom:10
    },
    amountcontainer:{
        paddingHorizontal:12,
        paddingVertical:5,
        backgroundColor:'white',
        justifyContent:'center',
        alignItems:'center',
        borderRadius:'7',

    },
    amount:{
        color:GlobleStyle.colors.primary500,
        fontWeight:'bold',
    }
})