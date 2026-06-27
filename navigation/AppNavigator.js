// navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import RingkasanScreen from '../screens/RingkasanScreen';
import PertemuanScreen from '../screens/PertemuanScreen';
import JadwalScreen from '../screens/JadwalScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerTitleAlign: 'center',

          // Header atas
          headerStyle: {
            backgroundColor: '#FFF1F3',
          },
          headerTintColor: '#6D4C41',
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
          },

          // Bottom Tab
          tabBarStyle: {
            backgroundColor: '#FFF1F3',
            borderTopColor: '#EAD7D7',
            height: 60,
            paddingBottom: 5,
            paddingTop: 5,
          },

          tabBarActiveTintColor: '#B76E79',
          tabBarInactiveTintColor: '#A79A9A',
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{
            title: 'Jadwal Kuliah',
          }}
        />

        <Tab.Screen
          name="Pertemuan"
          component={PertemuanScreen}
          options={{
            title: 'Daftar Pertemuan',
          }}
        />

        <Tab.Screen
          name="JadwalHari"
          component={JadwalScreen}
          options={{
            title: 'Jadwal Mingguan',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}