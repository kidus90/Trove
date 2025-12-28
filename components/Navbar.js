import React, { useState } from 'react';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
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
          <Icon
            name={
              page === 'Explore' ? 'home-outline' :
                page === 'My Books' ? 'book-open-outline' :
                page === 'My Swap' ? 'swap-horizontal' :
                page === 'Messages' ? 'message-text-outline' :
                'account-circle-outline'
            }
            size={30}
            color={active === page ? '#4A90E2' : '#9CA3AF'}
            style={{ marginLeft: 8 }}
          />
          <Text style={[styles.navText, active === page && styles.activeText]}>
            {page === 'Explore' ? 'Explore' :
             page === 'My Books' ? 'My Books' :
             page === 'My Swap' ? 'My Swap' :
             page === 'Messages' ? 'Messages' :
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
    height: 80.67,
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
    marginTop: 4,
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  activeText: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
});