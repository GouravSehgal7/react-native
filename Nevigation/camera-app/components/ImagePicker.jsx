import { View, Text, Button, Alert, Image, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { launchCameraAsync, useCameraPermissions, PermissionStatus } from 'expo-image-picker';

const ImagePicker = () => {
  const [pickedImage, setPickedImage] = useState();
  const [cameraPermissionsInfo, requestPermission] = useCameraPermissions();

  async function verifyPermission() {
    if (cameraPermissionsInfo.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestPermission();
      return permissionResponse.granted;
    }
    if (cameraPermissionsInfo.status === PermissionStatus.DENIED) {
      Alert.alert('Insufficient permission', 'Please grant camera permission');
      return false;
    }
    return true;
  }

  async function handleCamera() {
    const hasPermission = await verifyPermission();
    if (!hasPermission) {
      return;
    }
    const image = await launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5
    });
    if (!image.canceled) {
      console.log('Image URI:', image.assets[0].uri);
      setPickedImage(image.assets[0].uri);
    }
  }

  let imagePreview = <Text>No image yet</Text>;
  if (pickedImage) {
    imagePreview = <Image style={styles.image} source={{ uri: pickedImage }} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.preview}>
        {imagePreview}
      </View>
      <Button title="Click me" onPress={handleCamera} />
    </View>
  );
};

export default ImagePicker;

const styles = StyleSheet.create({
  container: {
    
    justifyContent: 'center',
    alignItems: 'center'
  },
  preview: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  image: {
    width: '100%',
    height: '100%'
  }
});
