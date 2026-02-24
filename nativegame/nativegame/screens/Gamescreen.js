import { View, Text, StyleSheet,Alert } from 'react-native'
import React, { useState } from 'react'
import Primartbutton from '../components/Primarybutton'
import Title from '../components/Title'
import Numbercontainer from '../components/Numbercontainer'


function generaterandombetweennum(min,max,exclude){
    const rndn = Math.floor(Math.random()*(max-min))+min;
    if(rndn === exclude){
        return generaterandombetweennum(min,max,exclude)
    } else{
        return rndn;
    }
}
    let minval = 1;
    let maxval = 100;
const Gamescreen = ({enterednum}) => {

    const initialguess = generaterandombetweennum(minval,maxval,enterednum)
    const [currentguess, setcurrentguess] = useState(initialguess)

    function nextguesshandler(direction){
        if(direction === 'lower' && currentguess < enterednum || direction === 'greater' && currentguess > enterednum){
            Alert.alert("don't lie","you know this is wrong",[{text:"sorry",style:'cancel'}])
            return;
        }
        if(direction === 'lower'){
            maxval = currentguess;
        }
        else{
            minval = currentguess+1;
        }
        const newrndn = generaterandombetweennum(minval,maxval,currentguess);
        setcurrentguess(newrndn)
        console.log('clicked');
    }


  return (
    <View style = {styles.screen}>
      <Title>Opponent's guess</Title>
      <Numbercontainer>{currentguess}</Numbercontainer>
      <View>
        <Text>Higher or Lower?</Text>
        <View style = {styles.buttonsection}>
            <View style={styles.buttoncontainer}><Primartbutton onpressevent={nextguesshandler.bind(this,'lower')}>-</Primartbutton></View>
            <View style={styles.buttoncontainer}><Primartbutton onpressevent={nextguesshandler.bind(this,'greater')}>+</Primartbutton></View>
        </View>

      </View>
    </View>
  )
}

export default Gamescreen

const styles = StyleSheet.create({
    screen:{
        flex:1,
        // backgroundColor:'white',
        paddingTop:50,
        paddingHorizontal:20
    },
    buttonsection:{
        // flex:1,
        // backgroundColor:'white',
        flexDirection:'row',
        // justifyContentL:'center',
        // alignItems:'center',
    },
    title:{
        fontSize:25,
        fontWeight:'bold',
        color:'red',
        textAlign:'center',
        borderWidth:2,
        borderColor:'red',
        padding:12
    },
    buttoncontainer:{
        flex:1
    }
})