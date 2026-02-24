import { StatusBar } from 'expo-status-bar';

import { NavigationContainer } from '@react-navigation/native';
import CatagoriesScreen from './screens/CatagoriesScreen';
import MealOverView from './screens/MealOverView';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MealDetails from './screens/MealDetails';
// import { gestureHandlerRootHOC } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();


export default function App() {
  return (

    <>
            <StatusBar style='light'/>
      <SafeAreaProvider>

        <NavigationContainer>
          <Stack.Navigator screenOptions={{
          headerStyle:{backgroundColor:'#7f2f25'},
          headerTintColor:'white',
          contentStyle:{backgroundColor:'#3f2f25'},
        }}>
            <Stack.Screen name="MealsCategories" component= {CatagoriesScreen} options={{
              title:'All Categories',
            }} />
            <Stack.Screen name="MealOverView" component= {MealOverView } />
            <Stack.Screen name='MealDetails' component={MealDetails}/>
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </>

  );
}


