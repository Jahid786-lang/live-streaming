import * as React from 'react';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';

import HomeScreen from '../screens/HomeScreen';
import CreateBattleScreen from '../screens/CreateBattleScreen';
import BattleRoomScreen from '../screens/BattleRoomScreen';
import ResultScreen from '../screens/ResultScreen';

import { navigationRef } from './navigationRef';
import IntroScreen from '@/screens/auth/IntroScreen';
import SignUpScreen from '@/screens/auth/Register';
import LoginScreen from '@/screens/auth/login';
import BattleScreen from '@/screens/battle/BattleScreen';
// 1. Typed Routes
export type RootStackParamList = {
  Home: undefined;
  CreateBattle: undefined;
  BattleRoom: {
    battleId: string;
    role?: 'writer' | 'viewer';
  };
  Result: {
    battleId: string;
    winner: 'A' | 'B';
  };
  Intro: undefined;
  NotFound: undefined;
  Signup: undefined;
  Login: undefined;
  Battle: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// 2. Deep Linking Config
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['livestreaming://', Linking.createURL('/')],
  config: {
    screens: {
      Home: '',
      CreateBattle: 'create',
      BattleRoom: {
        path: 'battle/:battleId',
        parse: {
          battleId: (id: string) => id,
          role: (role: string) => role as 'writer' | 'viewer',
        },
      },
      Result: {
        path: 'result/:battleId',
        parse: {
          battleId: (id: string) => id,
        },
      },
    },
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CreateBattle" component={CreateBattleScreen} />
        <Stack.Screen name="BattleRoom" component={BattleRoomScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
        <Stack.Screen name="Battle" component={BattleScreen} />
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="Signup" component={SignUpScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
} 
