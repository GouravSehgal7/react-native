import { View, Text, SafeAreaView, ScrollView, Image, Alert, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { images } from '../../constants';
import FormField from '../../Components/FormField';
import CustomeButton from '../../Components/CustomeButton';
import { Link, router } from 'expo-router';
import { useMutation } from '@apollo/client';
import { REGISTER_USER } from '../../graphql/mutation';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Signup = () => {
  const [Email, setEmail] = useState("");
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [isSubmit, setIsSubmit] = useState(false);
  const [register, { loading, error }] = useMutation(REGISTER_USER);

  const handleInputChange = (name, value) => {
    if (name === "Username") setUsername(value);
    if (name === "Email") setEmail(value);
    if (name === "Password") setPassword(value);
  };

  const submitSignup = async () => {
    setIsSubmit(true);
    try {
      const { data } = await register({
        variables: { username: Username, emailid: Email, password: Password },
      });

      if (data && data.register && data.register.token) {
        await AsyncStorage.setItem('token', data.register.token);
        router.replace('/Home');
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', e.message);
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <SafeAreaView className="w-full h-full bg-zinc-900">
      <ScrollView>
        <View className="w-full justify-center h-full my-9 px-4">
          <Image
            source={images.logo}
            resizeMode="contain"
            className="w-40 h-200"
          />
          <Text className="text-white font-bold text-xl">Signup to Foodies</Text>

          <View className="flex justify-center items-center">
            <FormField
              title="Username"
              value={Username}
              handlechangetext={(e) => handleInputChange('Username', e)}
              otherstyle="mt-10"
            />

            <FormField
              title="Email"
              value={Email}
              handlechangetext={(e) => handleInputChange('Email', e)}
              otherstyle="mt-7"
              keyboardType="email-address"
            />

            <FormField
              title="Password"
              value={Password}
              handlechangetext={(e) => handleInputChange('Password', e)}
              otherstyle="mt-7"
              secureTextEntry
            />

            <CustomeButton
              title="Sign-up"
              containerstyle="w-[90%] h-[7vh] rounded-xl flex-1 justify-center items-center bg-orange-500 mt-7"
              textstyles="text-white font-bold text-2xl"
              outercontainer="items-center"
              handlepress={submitSignup}
              disabled={isSubmit}
            />
          </View>

          {isSubmit && <ActivityIndicator size="large" color="#FF4500" className="mt-5" />}

          <View className="w-full h-15 text-base p-1 flex-row justify-center items-center">
            <Text className="text-white">Have an account?</Text>
            <Link href="/Signin" className="text-lg text-orange-700"> Sign-In</Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Signup;
