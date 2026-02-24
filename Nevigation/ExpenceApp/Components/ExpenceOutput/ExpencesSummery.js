import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { GlobleStyle } from '../../constants/styles';



const ExpencesSummery = ({period,expences}) => {
    const expencessum = expences.reduce((sum ,expence)=>{
        return sum+expence.amount
    },0);
  return (
    <View style={styles.constainer}>
      <Text style={styles.period}>{period}</Text>
      <Text style={styles.sum}>${expencessum.toFixed(2)}</Text>
    </View>
  )
}

export default ExpencesSummery


const styles = StyleSheet.create({
  constainer:{
    padding:8,
    backgroundColor:GlobleStyle.colors.primary50,
    borderRadius:7,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',


  },
  period:{
    fontSize:15,
    color:GlobleStyle.colors.primary400,

  },
  sum:{
    fontSize:17,
    fontWeight:'bold',
    color:GlobleStyle.colors.primary400,
  }
})