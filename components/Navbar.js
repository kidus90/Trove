import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Navbar = (props) => {
  const [active, setActive] = useState('My Swap');

  const handlePage = (page) => {
    props.setPage(page);
    setActive(page);
  };

  return (
    <View style={styles.navbarContainer}>
      {['Explore', 'My Books', 'My Swap', 'Messages', 'Profile'].map((page, index) => (
        <TouchableOpacity key={index} onPress={() => handlePage(page)}>
          <Text style={[styles.navText, active === page && styles.activeText]}>
            {page === 'Explore' ? 'Home' :
             page === 'My Books' ? 'Swapped' :
             page === 'My Swap' ? 'Swap' :
             page === 'Messages' ? 'Chat' :
             'Profile'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  navbarContainer: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#1F2937CC',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 5,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navText: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
  activeText: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
});