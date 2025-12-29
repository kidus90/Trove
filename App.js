import React from "react";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Explore from "./pages/Explore";
import My_Books from "./pages/My_Books";
import My_Swap from "./pages/My_Swap";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";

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

// import React, { useState, useEffect } from "react";
// import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
// import { StyleSheet, View, TouchableOpacity } from "react-native";
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import Navbar from "./components/Navbar.js";
// import Explore from "./pages/Explore.js";
// import My_Books from "./pages/My_Books.js";
// import My_Swap from "./pages/My_Swap.js";
// import Messages from "./pages/Messages.js";
// import Profile from "./pages/Profile.js";

// export default function App() {
//   const [activeTab, setActiveTab] = useState("My Swap");
//   useEffect(() => {
//     console.log(activeTab);
//   }, [activeTab]);

//   const Stack = createNativeStackNavigator();

//   return (<>
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="My Swap">
//         <Stack.Screen name="Explore" component={Explore} options={{ headerShown: false }}/>
//         <Stack.Screen name="My Books" component={My_Books} options={{ headerShown: false }}/>
//         <Stack.Screen name="My Swap" component={My_Swap} options={{ headerShown: false }}/>
//         <Stack.Screen name="Messages" component={Messages} options={{ headerShown: false }}/>
//         <Stack.Screen name="Profile" component={Profile} options={{ headerShown: false }}/>
//       </Stack.Navigator>
//     </NavigationContainer>
//     <Navbar setPage={setActiveTab} />

    {/* <View style={styles.container}>
      {activeTab === "Profile" && (
        <TouchableOpacity style={styles.addButton}>
          <Icon name="plus" size={32} color="white" />
        </TouchableOpacity>
      )}
    </View> */}
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#101622",
//     justifyContent: "space-between",
//   },
//   pageContainer: {
//     flex: 1,
//   },
//   addButton: {
//     position: "absolute",
//     right: 20,
//     bottom: 90,
//     backgroundColor: "#61AFEF",
//     width: 70,
//     height: 70,
//     borderRadius: 99,
//     alignSelf: "center",
//     justifyContent: "center",
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     elevation: 6,
//   },
// });
