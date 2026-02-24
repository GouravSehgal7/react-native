import { View, Text, FlatList, StyleSheet } from 'react-native'
import React from 'react'
import ExpenceItem from './ExpenceItem'



function renderexpences(expdata){
    return(
        <ExpenceItem {...expdata.item}/>
    )
}

const ExpencesList = ({expences}) => {

  return (
    <View style={styles.container}>
      <FlatList  data={expences} renderItem={renderexpences} keyExtractor={(item)=>item.id}/>
    </View>
  )
}

export default ExpencesList

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});