import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from 'styled-components/native';
import { FontAwesome } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import HistoryScreen from '../screens/HistoryScreen';
import QrPaymentScreen from '../screens/QrPaymentScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, 
        tabBarStyle: {
          backgroundColor: theme.card, 
          borderTopWidth: 0,           
          elevation: 0,                
          height: 60,                 
        },
        tabBarActiveTintColor: theme.primary,   
        tabBarInactiveTintColor: theme.secondary, 

        tabBarIcon: ({ color, size, focused }) => {
          let iconName: React.ComponentProps<typeof FontAwesome>['name'];

          if (route.name === 'Anasayfa') {
            iconName = 'home';
          } else if (route.name === 'Geçmiş') {
            iconName = 'history';
          } else { // QrÖdeme
            iconName = 'qrcode';
          }

          return <FontAwesome name={iconName} size={focused ? 30 : 28} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Anasayfa" component={HomeScreen} />
      <Tab.Screen name="Geçmiş" component={HistoryScreen} />
      <Tab.Screen name="QR Ödeme" component={QrPaymentScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
