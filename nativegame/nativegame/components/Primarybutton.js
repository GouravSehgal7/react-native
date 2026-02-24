import { View, Text, Pressable, StyleSheet } from 'react-native'
import Color from '../constants/color'

const Primartbutton = ({ children, onpressevent }) => {
    return (

        <View style={styles.buttonoutercontainer}>
            <Pressable style={(pressed)=> pressed ? [styles.pressed,styles.buttoninnercontainer] : styles.buttoninnercontainer} onPress={onpressevent} android_ripple={{ color: Color.primart2 }}>
                <Text style={styles.buttontext}>{children}</Text>
            </Pressable>
        </View>

    )
}

export default Primartbutton

const styles = StyleSheet.create({
    buttonoutercontainer:{
        borderRadius: 28,
        margin: 6,
        overflow:'hidden',
    },
    buttoninnercontainer: {
        backgroundColor: Color.primary1,
        paddingHorizontal: 16,
        paddingVertical: 8,
        elevation: 2
    },
    buttontext: {
        color: 'white',
        textAlign: 'center'
    },
     pressed:{
        opacity:0.75,
     }

})