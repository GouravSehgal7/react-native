import { View, Text , StyleSheet} from 'react-native'
import React from 'react'
import ExpenceOutput from '../Components/ExpenceOutput/ExpenceOutput'



const RecentExpancesScreen = () => {
  return (
    <View style={styles.container}>
      <ExpenceOutput expencesperid="Last 7 days" />
    </View>
  )
}

export default RecentExpancesScreen

const styles = StyleSheet.create({
  container: {
      flex: 1,
  },
});