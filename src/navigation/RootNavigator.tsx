
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import TabNavigator from './TabNavigator';
import AnketScreen from '../screens/AnketScreen';
import CampaignsScreen from '../screens/CampaignsScreen';
import BranchesScreen from '../screens/BranchesScreen';


export type RootStackParamList = {
  Main: undefined;
  Anket: undefined;
  Campaigns: undefined;
  Branches: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Anket" component={AnketScreen} />
      <Stack.Screen name="Campaigns" component={CampaignsScreen} />
      <Stack.Screen name="Branches" component={BranchesScreen} />
    </Stack.Navigator>
  );
};



export default RootNavigator;
