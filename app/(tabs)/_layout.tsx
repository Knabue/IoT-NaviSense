import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { AlertProvider } from '../../src/context/AlertContext';
import { SettingsProvider } from '../../src/context/SettingsContext';

export default function TabLayout() {
  return (
    <AlertProvider>
      <SettingsProvider>
        <Tabs screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#D32F2F',
        }}>
          <Tabs.Screen name="index" options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Ionicons name="home" size={22} color={color} />,
          }} />
          <Tabs.Screen name="settings" options={{
            title: 'Settings',
            tabBarIcon: ({ color }) => <Ionicons name="settings" size={22} color={color} />,
          }} />
          <Tabs.Screen name="profile" options={{
            title: 'Profile',
            tabBarIcon: ({ color }) => <Ionicons name="person" size={22} color={color} />,
          }} />
        </Tabs>
      </SettingsProvider>
    </AlertProvider>
  );
}