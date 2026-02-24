import AsyncStorage from '@react-native-async-storage/async-storage';

export const settoken = async(token)=>{
    try{

        await AsyncStorage.setItem('token',token)
    }
    catch(err){
        console.error('Error setting token', err);
        throw new Error(err.message)
    }
}


export const gettoken =async ()=>{
    try {
        return await AsyncStorage.getItem('token');
    } catch (err) {
        console.error('Error setting token', err);
        throw new Error(err.message)
    }
}


export const deletetoken = async ()=>{
    try {
        await AsyncStorage.removeItem('token')
    } catch (err) {
        console.error('Error setting token', err);
        throw new Error(err.message)
    }
}