import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { useLayoutEffect } from 'react';
import IconButton from '../Components/UI/IconButton';
import { GlobleStyle } from '../constants/styles';

const ManageExpanceScreen = ({route,navigation}) => {
  const editexpenceid = route.params?.expenceid;
  const isedited = !!editexpenceid

useLayoutEffect(() => {
  
  navigation.setOptions({
    title:isedited?'Edit Expence' : 'Add Expence'
  })

}, [isedited,navigation])

function deletexpencehandler(){

}


  return (
    <View style = {styles.container}>
      {isedited&&
      (    <View style= {styles.deletecontainer}><IconButton icon="trash" color={GlobleStyle.colors.error500} size={36} onpress={deletexpencehandler} /> </View>)}
    </View>
  )
}

export default ManageExpanceScreen


const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:23,
    backgroundColor:GlobleStyle.colors.primary800
  },
  deletecontainer:{
    padding:8,
    marginTop:18,
    borderTopWidth:2,
    borderTopColor:GlobleStyle.colors.primary200,
    alignItems:'center',
  }
})