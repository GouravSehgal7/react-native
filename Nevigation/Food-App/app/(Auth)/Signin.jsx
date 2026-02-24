import { View, Text, SafeAreaView, ScrollView, Image, Alert } from 'react-native'
import React, { useState } from 'react'
import { images } from '../../constants'
import FormField from '../../Components/FormField'
import CustomeButton from '../../Components/CustomeButton'
import { Link , router } from 'expo-router'
import axios from 'axios'


const Signin = () => {


  const [form, setform] = useState({
    Email: '',
    Password: '',
  })

  const handlelogin =async ()=>{
  //   try {
  //     const response = await axios.post('http://192.168.169.22:3000/graphql', {
  //       query: `
  //         mutation {
  //           login(emailid: "${form.Email}", password: "${form.Password}") {
  //             token
  //           }
  //         }
  //       `
  //     });
  //     console.log(response.data.data.login.token);
  //     const token = response.data.data.login.token;
  //   router.replace('/Home')
  // }
  // catch (error) {
  //   console.error('Login error:', error);
  //   Alert.alert('Login Failed', 'Invalid credentials. Please try again.');
  // }
}


  return (
    <SafeAreaView className="w-full h-full bg-zinc-900">
      <ScrollView>
        <View className="w-full justify-center  h-full  my-9 px-4">
          <Image
            source={images.logo}
            resizeMode='contain'
            className=" w-40 h-200"
          />
          <Text className="text-white font-bold text-xl">Login to Foodies</Text>

          <View className = "flex justify-center items-center">
          <FormField
            title="Email"
            value={form.Email}
            handlechangetext={(e) => setform({ ...form, Email: e })}
            otherstyle="mt-7"
            KeyboardType="email-address"
          />

          <FormField
            title="Password"
            value={form.Password}
            handlechangetext={(e) => setform({ ...form, Password: e })}
            otherstyle="mt-7"
            KeyboardType="Password"
          />

          <CustomeButton
            title="Sign-in"
            containerstyle="w-[90%] h-[7vh] rounded-xl flex-1 justify-center items-center bg-orange-500 mt-7"
            textstyles="text-white font-bold text-2xl"
            outercontainer = "items-center"
            handlepress={handlelogin}
          />
          </View>
          

          <View className=" w-full h-15 text-base p-1 flex-row justify-center items-center">
            <Text className="text-white">
              Don't have any account? 
            </Text>
            <Link href="/Signup" className=' text-lg text-orange-700'> Sign-up</Link>
          </View>

        </View>



      </ScrollView>
    </SafeAreaView>
  )
}

export default Signin