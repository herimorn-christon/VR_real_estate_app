import { Tabs } from 'expo-router/tabs';
import { Platform } from 'react-native';
import { Chrome as Home, Camera, Compass, Heart, User } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary[700],
        tabBarInactiveTintColor: Colors.neutral[400],
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: Colors.neutral[200],
          height: Platform.OS === 'ios' ? 88 : 60,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter-Medium',
          fontSize: 12,
        },
        headerStyle: {
          backgroundColor: Colors.white,
          borderBottomColor: Colors.neutral[200],
          borderBottomWidth: 1,
        },
        headerTitleStyle: {
          fontFamily: 'Inter-Medium',
          color: Colors.neutral[800],
          fontSize: 16,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Discover',
          headerTitle: 'Discover Properties',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="ar-visualize"
        options={{
          title: 'Visualize',
          headerTitle: 'AR Visualize',
          tabBarIcon: ({ color, size }) => <Camera size={size} color={color} />,
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="tours"
        options={{
          title: 'Tours',
          headerTitle: 'Virtual Tours',
          tabBarIcon: ({ color, size }) => <Compass size={size} color={color} />,
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          headerTitle: 'Saved Properties',
          tabBarIcon: ({ color, size }) => <Heart size={size} color={color} />,
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'My Profile',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
          headerShown: true,
        }}
      />
    </Tabs>
  );
}