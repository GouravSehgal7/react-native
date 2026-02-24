import { View, Text, Pressable } from 'react-native'
import React from 'react'

const CustomeButton = ({ title, handlepress, containerstyle, textstyles, isLoading,outercontainer }) => {
    return (



        <View className={` w-full justify-center ${outercontainer}`}>
            <Pressable android_ripple={{ color: 'white' }} className={`  ${containerstyle} ${isLoading ? 'opacity-5' : ''}`} disabled={isLoading} onPress={handlepress} >
                <Text className={`  ${textstyles}`}>{title}</Text>
            </Pressable>
        </View>
    )
}

export default CustomeButton