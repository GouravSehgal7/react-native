import { View, StyleSheet } from 'react-native'
import React from 'react'
import ExpencesList from './ExpencesList'
import ExpencesSummery from './ExpencesSummery'
import { GlobleStyle } from '../../constants/styles'


const dummyexpence = [
    {
        id:'e1',
        description:'a pair of dolls',
        amount:29.34,
        date:new Date('2023-12-6')
    },
    {
        id:'e2',
        description:'a pair of banana',
        amount:23.34,
        date:new Date('2021-1-4')
    },
    {
        id:'e3',
        description:'a pair of book',
        amount:255.34,
        date:new Date('2021-7-4')
    },
    {
        id:'e4',
        description:'a pair of shoe',
        amount:23.24,
        date:new Date('2021-1-4')
    },
    {
        id:'e5',
        description:'a pair of dolls',
        amount:29.34,
        date:new Date('2023-12-6')
    },
    {
        id:'e6',
        description:'a pair of banana',
        amount:23.34,
        date:new Date('2021-1-4')
    },
    {
        id:'e7',
        description:'a pair of book',
        amount:255.34,
        date:new Date('2021-7-4')
    },
    {
        id:'e8',
        description:'a pair of shoe',
        amount:23.24,
        date:new Date('2021-1-4')
    },
    {
        id:'e9',
        description:'a pair of dolls',
        amount:29.34,
        date:new Date('2023-12-6')
    },
    {
        id:'e10',
        description:'a pair of banana',
        amount:23.34,
        date:new Date('2021-1-4')
    },
    {
        id:'e11',
        description:'a pair of book',
        amount:255.34,
        date:new Date('2021-7-4')
    },
    {
        id:'e12',
        description:'a pair of shoe',
        amount:23.24,
        date:new Date('2021-1-4')
    },
    {
        id:'e13',
        description:'a pair of dolls',
        amount:29.34,
        date:new Date('2023-12-6')
    },
    {
        id:'e14',
        description:'a pair of banana',
        amount:23.34,
        date:new Date('2021-1-4')
    },
    {
        id:'e15',
        description:'a pair of book',
        amount:255.34,
        date:new Date('2021-7-4')
    },
    {
        id:'e16',
        description:'a pair of shoe',
        amount:23.24,
        date:new Date('2021-1-4')
    },
];

const ExpenceOutput = ({expences , expencesperid}) => {
  return (
    <View style={styles.container}>
        <ExpencesSummery period={expencesperid} expences={dummyexpence}/>
        <ExpencesList expences={dummyexpence}/>
    </View>
  )
}

export default ExpenceOutput

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:GlobleStyle.colors.primary700

    }
})