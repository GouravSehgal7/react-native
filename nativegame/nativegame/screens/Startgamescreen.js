import { View, Text ,TextInput,ScrollView,StyleSheet,Alert,useWindowDimensions,KeyboardAvoidingView } from 'react-native'
import Primartbutton from '../components/Primarybutton'
import { useState } from 'react'
import Color from '../constants/color'

const Startgamescreen = ({onpicknum}) => {

    const [enterednum, setenterednum] = useState('')
// allow us to perforom dynamic dimenshion
    const {width,height} = useWindowDimensions();

    function handletextinput(enteredtext){
        setenterednum(enteredtext);
    }
    function resetinputhandler(){
        setenterednum('')
    }

    function submitbutton(){
        const chosenum = parseInt(enterednum);
        if(isNaN(chosenum) || chosenum<=0 ||chosenum>99){
            Alert.alert('Invalid number',
                'Please enter a number between 1 to 99.',
                [{text:'okay',style:'default',onPress:resetinputhandler}]);
                return;
        }
        onpicknum(chosenum);
    }


    const margintop = height<300?30:100;




  return (
    <ScrollView>
    <KeyboardAvoidingView behavior='position'>
    <View style={[styles.inputcontainer, {marginTop:margintop}]}>
        <TextInput value={enterednum} style={styles.numberinput} maxLength={2} keyboardType='number-pad' autoCapitalize='none' autoCorrect={false} onChangeText={handletextinput}/>
        <View style={styles.buttonscontainer}>
            <View style={styles.buttoncontainer}><Primartbutton onpressevent={resetinputhandler}>reset</Primartbutton></View>
            <View style={styles.buttoncontainer}><Primartbutton onpressevent={submitbutton}>submit</Primartbutton></View>
        </View>

    </View>
    </KeyboardAvoidingView>
    </ScrollView>
  )
}

export default Startgamescreen

const styles = StyleSheet.create({
    inputcontainer:{
        // flex:1,
        marginHorizontal:20,
        borderRadius:8,
        elevation:6,
        shadowColor:'black',
        shadowOffset:{ width:2,height:3},
        shadowRadius:9,
        shadowOpacity:0.8,
        padding:16,
        marginTop:100,
        backgroundColor:Color.inputcolor,
        alignItems:'center'
    },
    numberinput:{
        height:50,
        fontSize:32,
        borderBottomColor:Color.color3,
        borderBottomWidth:2,
        color:Color.color3,
        marginVertical:9,
        fontWeight:'bold',
        width:100,
        textAlign:'center',
        
    },
    buttonscontainer:{
        flexDirection:'row',

    },
    buttoncontainer:{
        flex:1
    }
})