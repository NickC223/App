import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import ProductosScreen from './screens/ProductosScreen';
import UsuariosScreen from './screens/UsuariosScreen';

export default function AppStackNavigation(){
  const Stack = createNativeStackNavigator();

  return(
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Productos" component={ProductosScreen} />
        <Stack.Screen name="Usuarios" component={UsuariosScreen} />
        </Stack.Navigator>
    </NavigationContainer>
  );
}
