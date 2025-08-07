import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import ProductosScreen from '../screens/ProductosScreen';
import UsuariosScreen from '../screens/UsuariosScreen';
import AddProductosScreen from '../screens/AddProductosScreen';

export default function HomeStackNavigator(){
  const Stack = createNativeStackNavigator();

  return(
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Productos" component={ProductosScreen} />
        <Stack.Screen name="Usuarios" component={UsuariosScreen} />
        <Stack.Screen name="AddProductos" component={AddProductosScreen} />
      </Stack.Navigator>
  );
}
