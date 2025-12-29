import React, { useState, useEffect } from 'react';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import Navbar from './components/Navbar.js';
import Explore from './pages/Explore.js';
import My_Books from './pages/My_Books.js';
import My_Swap from './pages/My_Swap.js';
import Messages from './pages/Messages.js';
import Profile from './pages/Profile.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('My Swap');
  useEffect(() => {
    console.log(activeTab);
  }, [activeTab]);

  return (
    <View style={styles.container}>
      <View style={styles.pageContainer}>
        {activeTab === 'Explore' && <Explore />}
        {activeTab === 'My Books' && <My_Books />}
        {activeTab === 'My Swap' && <My_Swap />}
        {activeTab === 'Messages' && <Messages />}
        {activeTab === 'Profile' && <Profile />}
      </View>
      <Navbar setPage={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101622',
    justifyContent: 'space-between',
  },
  pageContainer: {
    flex: 1,
  },
});