import React, { useState, useCallback } from "react";
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiFetch, ENDPOINTS } from '../api/app';

const Coin = () => {
  const navigation = useNavigation();
  const [points, setPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const fetchUserPoints = async () => {
        try {
          const token = await AsyncStorage.getItem('userToken');
          if (!token) {
            setLoading(false);
            return;
          }

          const response = await apiFetch(ENDPOINTS.me, {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
          const userData = await response.json();
          if (response.ok) {
            setPoints(userData.points || 0);
          }
        } catch (error) {
          console.error('Error fetching user points:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchUserPoints();
    }, [])
  );

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Account')}>
      <View style={styles.headerRight}>
        <View style={styles.coinContainer}>
          <Icon name="currency-usd" size={18} color="#60A5FA" />
          <Text style={styles.coinText}>
            {loading ? '...' : points.toLocaleString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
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