import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

const IconButton = ({icon,size,color,onpress}) => {
    return (
        <Pressable 
        onPress={onpress}
        style={({pressed})=>pressed && styles.pressed}
        >
            <View>
                <Ionicons name={icon} size={size} color={color}/>
            </View>
        </Pressable>
    )
}

export default IconButton

const styles = StyleSheet.create({
    buttoncontainer:{
        borderRadius:25,
        padding:6,
        margin:8,
        marginHorizontal:8,
        marginVertical:7
    },
    pressed:{
        opacity:0.5
    }
})