import { HapticTab } from '@/components/haptic-tab';
import { useTheme } from '@react-navigation/native';
import { Tabs } from 'expo-router';
import React from 'react';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function TabLayout() {
  
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.text,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome name="list" size={24} color={color} />,
        }}
      />
        <Tabs.Screen
        name="details/[name]"
        options={{
          title: 'Details',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="pokeball" size={24} color={color} />,
        }}
      />
      
    </Tabs>
  );
}
