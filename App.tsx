import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './screens/HomeScreen';
import TicketTypeScreen from './screens/TicketTypeScreen';
import TicketListScreen from './screens/TicketListScreen';

const Tab = createBottomTabNavigator();

export default function App(): JSX.Element {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }: { color: string; size: number }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';
            if (route.name === 'Ticket Type') iconName = 'ticket';
            else if (route.name === 'Tickets') iconName = 'list';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#d32f2f',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Ticket Type" component={TicketTypeScreen} />
        <Tab.Screen name="Tickets" component={TicketListScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
