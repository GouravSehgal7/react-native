
import { StyleSheet, ImageBackground, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Startgamescreen from './screens/Startgamescreen';
import { useState } from 'react';
import Gamescreen from './screens/Gamescreen';
import Gameoverscreen from './screens/Gameoverscreen';
import { StatusBar } from 'expo-status-bar';
export default function App() {
  
  const [usernumber, setusernumber] = useState()

  function pickednumberhandler(number) {
    setusernumber(number)
  }

  let screen = <Startgamescreen onpicknum={pickednumberhandler} />
  if (usernumber) {
    screen = <Gamescreen enterednum={usernumber}/>
  }

  return (
<>
<StatusBar style='light' hidden/>
<LinearGradient colors={['orange', 'pink']} style={styles.rootscreen}>
      <ImageBackground source={require('./assets/favicon.png')} resizeMode='cover' imageStyle={styles.imageback} style={styles.rootscreen}>
        <SafeAreaView style = {styles.rootscreen}>
          {screen}
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
</>



  );
}

const styles = StyleSheet.create({
  rootscreen: {
    flex: 1
  },
  imageback: {
    opacity: 0.15
  }
});
