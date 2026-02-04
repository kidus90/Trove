import React from "react";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Explore from "./pages/Explore";
import My_Books from "./pages/My_Books";
import My_Swap from "./pages/My_Swap";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Exchange from "./pages/Exchange";
import SwapSuccess from "./pages/SwapSuccess";
import ExchangeClosed from "./pages/ExchangeClosed";
import AddBook from "./pages/AddBook";
import Account from "./pages/Account";
import LoginScreen from "./pages/Login";
import SignUp from "./pages/Signup";
import Setting from "./pages/Setting";
import ChangePassword from "./pages/ChangePassword";
import EmailPreferences from "./pages/EmailPreferences";
import EditProfile from "./pages/EditProfile";
import ChatList from "./pages/ChatList";
import TermsandCondition from "./pages/TermsandCondition";
import BookDetail from "./pages/BookDetail"

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator() {
  return (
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
          name="ChatList"
          component={ChatList}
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
  );
}

export default function App() {
  return (
  <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ 
          headerShown: false,
          headerStyle: {
            backgroundColor: '#101622',
          },
          headerTintColor: '#fff'}}
        initialRouteName="Login">
        
        {/* Tabs are the main entry */}
        <Stack.Screen name="MainTabs" component={TabNavigator} />

        {/* Extra stack screens */}
        <Stack.Screen name="Exchange" component={Exchange} />
        <Stack.Screen name="SwapSuccess" component={SwapSuccess} />
        <Stack.Screen name="ExchangeClosed" component={ExchangeClosed} />
        <Stack.Screen name="AddBook" component={AddBook} />
        <Stack.Screen name="Account" component={Account} options={{ headerShown: true, title: "Account Settings" }} />
        <Stack.Screen name="Login" component={LoginScreen}/>
        <Stack.Screen name="SignUp" component={SignUp} options={{ headerShown: true, title: "Sign Up" }} />
        <Stack.Screen name="Settings" component={Setting} options={{ headerShown: true, title: "Settings" }} />
        <Stack.Screen name="ChangePassword" component={ChangePassword} options={{ headerShown: true, title: "Change Password" }} />
        <Stack.Screen name="EmailPreferences" component={EmailPreferences} options={{ headerShown: true, title: "Email Preferences" }} />
        <Stack.Screen name="EditProfile" component={EditProfile} options={{ headerShown: true, title: "Edit Profile" }} />
        <Stack.Screen name="MessagesDetail" component={Messages} />
        <Stack.Screen name="Terms" component={TermsandCondition} options={{ headerShown: true, title: "Terms and Condition" }}/>
        <Stack.Screen name="Details" component={BookDetail}/>
      </Stack.Navigator>
    </NavigationContainer>
);
}