import React from "react";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Explore from "./pages/Explore";
import My_Books from "./pages/My_Books";
import My_Swap from "./pages/My_Swap";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Exchange from "./pages/Exchange";
import SwapSuccess from "./pages/SwapSuccess";
import ExchangeClosed from "./pages/ExchangeClosed";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="My Swap"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#101622EE",
            borderTopColor: "#101622EE",
            height: 65,
          },
          tabBarActiveTintColor: "#61AFEF",
          tabBarInactiveTintColor: "#C4C4C4",
        }}
      >
        <Tab.Screen
          name="Explore"
          component={Explore}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="compass-outline" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="My Books"
          component={My_Books}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="book-outline" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="My Swap"
          component={My_Swap}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="swap-horizontal" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Messages"
          component={Messages}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="message-outline" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="account-outline" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}