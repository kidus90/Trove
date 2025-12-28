import React, { useState, useEffect} from 'react';
import Navbar from './components/Navbar.js';
import { StyleSheet } from 'react-native';
import Explore from './pages/Explore.js';
import My_Books from './pages/My_Books.js';
import My_Swap from './pages/My_Swap.js';
import Messages from './pages/Messages.js';
import Profile from './pages/Profile.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('My Swap');
  useEffect(() => {console.log(activeTab)}, [activeTab]);
  return (<div style={styles.container}>
  <div>
      {activeTab === 'Explore' && <Explore />}
      {activeTab === 'My Books' && <My_Books />}
      {activeTab === 'My Swap' && <My_Swap />}
      {activeTab === 'Messages' && <Messages />}
      {activeTab === 'Profile' && <Profile />}
    </div>
   <Navbar setPage={setActiveTab} />
   </div>
  );
}
const styles = StyleSheet.create({
container: {
  flex: 1,
  flexDirection: 'column', 
  justifyContent: 'space-between', 
  height: '100vh', 
  backgroundColor: '#101622'
}
});