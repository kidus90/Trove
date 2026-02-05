import React, { useEffect, useState, useCallback, useRef } from "react";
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View } from 'react-native';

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
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Login');
  const navigationRef = useRef();
  const [hasToken, setHasToken] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
          setInitialRoute('MainTabs');
          setHasToken(true);
        } else {
          setInitialRoute('Login');
          setHasToken(false);
        }
      } catch (e) {
        setInitialRoute('Login');
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, []);
  const handleStateChange = useCallback(async (state) => {
    try {
      if (!state) return;
      // find the deepest active route name (handles nested navigators)
      const getActiveRouteName = (s) => {
        const route = s.routes && s.routes[s.index];
        if (!route) return null;
        if (route.state) return getActiveRouteName(route.state);
        return route.name;
      };
      const currentName = getActiveRouteName(state);
      if (currentName) await AsyncStorage.setItem('lastRoute', currentName);
    } catch (err) {
      console.warn('Failed to persist nav state', err);
    }
  }, []);

  const handleOnReady = useCallback(async () => {
    try {
      if (!hasToken) return;
      const last = await AsyncStorage.getItem('lastRoute');
      if (last && navigationRef.current) {
        // navigate to last route if different
        const cur = navigationRef.current.getCurrentRoute?.();
        if (!cur || cur.name !== last) {
          // if the last route is one of the tab screens, navigate into the Tab navigator
          const TAB_SCREENS = ['Explore','My Books','My Swap','ChatList','Profile'];
          if (TAB_SCREENS.includes(last)) {
            navigationRef.current.navigate('MainTabs', { screen: last });
          } else {
            navigationRef.current.navigate(last);
          }
        }
      }
    } catch (err) {
      console.warn('Failed to restore last route', err);
    }
  }, [hasToken]);

  if (checkingAuth) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#101622'}}>
        <ActivityIndicator size="large" color="#61AFEF" />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef} onStateChange={handleStateChange} onReady={handleOnReady}>
      <Stack.Navigator 
        screenOptions={{ 
          headerShown: false,
          headerStyle: {
            backgroundColor: '#101622',
          },
          headerTintColor: '#fff'}}
        initialRouteName={initialRoute}>
        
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