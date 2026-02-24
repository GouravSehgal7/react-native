import { View, Text,StyleSheet } from 'react-native'
import React from 'react'
import ExpenceOutput from '../Components/ExpenceOutput/ExpenceOutput'


const AllExpancesScreen = () => {
  return (
    <View style={styles.container}>
      <ExpenceOutput expencesperid="Total" />
    </View>
  )
}

export default AllExpancesScreen

const styles = StyleSheet.create({
  container: {
      flex: 1,
  },
});