import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeStackNavigator from './HomeStackNavigator'

export default function TabNavigator(){
const Tab = createBottomTabNavigator();

  return(
    
      <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              let iconName: any;
              if(route.name === 'Home') {
                iconName = 'home';
              } 
              return <Ionicons name={iconName} size={size} color={color} />
            },
            tabBarActiveTintColor: '#007aff',
            tabBarInactiveTintColor: 'grey'
          })}
      >
        <Tab.Screen name="Home" component={HomeStackNavigator} />
      </Tab.Navigator>
  );
}
