import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import EventListScreen from './screens/EventListScreen';
import EventDetailsScreen from './screens/EventDetailsScreen';
import AddEventScreen from './screens/AddEventScreen';
import MapScreen from './screens/MapScreen'; // ✅ Import MapScreen

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen 
          name="EventListScreen" 
          component={EventListScreen} 
          options={{ title: 'Events', headerLeft: null }} 
        />
        <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
        <Stack.Screen name="AddEvent" component={AddEventScreen} />
        <Stack.Screen name="MapScreen" component={MapScreen} /> {/* ✅ Add MapScreen here */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
