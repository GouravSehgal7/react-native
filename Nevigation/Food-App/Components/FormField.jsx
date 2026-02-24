import { View, Text,TextInput, TouchableOpacity,Image} from 'react-native'
import React, { useState } from 'react'
import { icons, images } from '../constants'



const FormField = ({title,handlechangetext,value,otherstyle,KeyboardType,placeholder}) => {
    const [showpassword, setshowpassword] = useState(false)
  return (
    <View className =  {`space-y-3 ${otherstyle}`}>
      <Text className = "text-base text-white font-medium">{title}</Text>
        <View className = "w-[90%] flex-row h-16 bg-slate-800 border-2 border-blue-400 rounded-lg px-4  items-center focus:border-orange-500 focus:bg-orange-900">
            <TextInput 
            className = " w-full h-6 flex-1  text-white font-semibold text-base"
            placeholder={placeholder}
            value={value}
            onChange={handlechangetext}
            placeholderTextColor="#7b7b8b"
            secureTextEntry={title === 'Passowrd' && !showpassword}
            />
 
            {title === 'Password'&&(
                <TouchableOpacity
                onPress={()=>setshowpassword(!showpassword)}
                >
                    <Image 
                    source={!showpassword ? icons.eye:icons.eyeHide}
                    resizeMode='contain'
                    className = " w-6 h-6"
                    />
                </TouchableOpacity>
            )}

        </View>
    </View>
  )
}

export default FormField