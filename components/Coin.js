import React from "react";
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { View, Text, StyleSheet } from "react-native";

const currentUser = {
  coins: 2450,
};
const Coin = () => {
  return (
    <View style={styles.headerRight}>
      <View style={styles.coinContainer}>
        <Icon name="currency-usd" size={18} color="#60A5FA" />
        <Text style={styles.coinText}>
          {currentUser.coins.toLocaleString()}
        </Text>
      </View>
    </View>
  );
};

export default Coin;

const styles = StyleSheet.create({
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333A4C',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  coinText: {
    color: '#60A5FA',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  }
})