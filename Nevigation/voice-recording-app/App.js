import { View, Text, Button, Alert, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Audio } from 'expo-av';

const App = () => {
  const [recording, setRecording] = useState();
  const [recordings, setRecordings] = useState([]);
  const [permissionResponse, requestPermission] = Audio.usePermissions();
  const [message, setMessage] = useState("");

  async function stopRecording() {
    setRecording(undefined);
    await recording.stopAndUnloadAsync();
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
    });

    const uri = recording.getURI();
    // console.log('Recording stopped and stored at', uri);

    setRecordings((prevRecordings) => [
      ...prevRecordings,
      { uri, id: new Date().getTime().toString() },
    ]);
  }

  async function startRecording() {
    try {
      if (permissionResponse.status !== 'granted') {
        console.log('Requesting permission..');
        await requestPermission();
      }
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      // console.log(recording);
      setRecording(recording);
      console.log('Recording started');
    } catch (error) {
      Alert.alert('some error occurred', error);
    }
  }

  async function playRecording(uri) {
    try {
      const { sound } = await Audio.Sound.createAsync({ uri });
      await sound.playAsync();
    } catch (error) {
      Alert.alert('Error playing recording', error);
    }
  }

  return (
    <View>
      <Text>App</Text>
      <Button
        title={recording ? 'Stop Recording' : 'Start Recording'}
        onPress={recording ? stopRecording : startRecording}
      />
      <FlatList
        data={recordings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            {/* <Text>{item.uri}</Text> */}
            <Button title="Play" onPress={() => playRecording(item.uri)} />
          </View>
        )}
      />
    </View>
  );
};

export default App;
