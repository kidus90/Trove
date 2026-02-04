import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

// Helper to format amount for display
const formatAmount = (amount) => {
  const sign = amount >= 0 ? '+' : '-';
  const absAmount = Math.abs(amount).toFixed(2);
  return `${sign} ${absAmount}`;
};

const Account = () => {
  const [accountData, setAccountData] = useState(null);

  useEffect(() => {
    // use the authenticated 'me' endpoint which returns current user data
    const load = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) {
          console.warn('No auth token found for /me request');
          setAccountData({ points: 0, recent_transactions: [] });
          return;
        }

        const res = await fetch('http://localhost:3000/me', {
          headers: { 'Authorization': `Bearer ${token}` },
        });

        if (!res.ok) {
          console.error('Failed to fetch /me:', res.status);
          setAccountData({ points: 0, recent_transactions: [] });
          return;
        }

        const data = await res.json();
        setAccountData(data);
      } catch (err) {
        console.error('Failed to load account data:', err);
        setAccountData({ points: 0, recent_transactions: [] });
      }
    };

    load();
  }, []);

  if (!accountData) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1A202C" />
        <Text style={{ color: 'white', textAlign: 'center', marginTop: 40 }}>
          Loading account data...
        </Text>
      </SafeAreaView>
    );
  }
  

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* Current Trover Points */}
        <View style={styles.pointsSection}>
          <Text style={styles.currentPointsText}>
            {(accountData.points || 0).toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
            <Icon name="star" size={24} color="#61AFEF" style={styles.starIcon} />
          </Text>
          <Text style={styles.pointsSubtitle}>Current Trover Points</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.actionButton} onPress={() => console.log('Top Up')}>
            <Icon name="plus" size={20} color="white" />
            <Text style={styles.actionButtonText}>Top Up</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => console.log('Send')}>
            <Icon name="send" size={20} color="white" />
            <Text style={styles.actionButtonText}>Send</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryCardsRow}>
          <View style={styles.summaryCard}>
            <Icon name="store-outline" size={28} color="#C4C4C4" style={{ marginBottom: 10 }} />
            <Text style={styles.summaryValue}>{accountData.completed_swaps_count || 0}</Text>
            <Text style={styles.summaryLabel}>Total Transactions</Text>
          </View>
          <View style={styles.summaryCard}>
            <Icon name="chart-line" size={28} color="#4CAF50" style={{ marginBottom: 10 }} />
            <Text style={styles.summaryValue}>{accountData.points_spent || 0}</Text>
            <Text style={styles.summaryLabel}>Total Spend Points</Text>
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionsSection}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.transactionsTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={() => console.log('View All Transactions')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {(accountData.recent_transactions || []).map((transaction) => (
            <TouchableOpacity
              key={transaction.id}
              style={styles.transactionItem}
              onPress={() => console.log('Transaction tapped:', transaction.id)}
            >
              <View style={[styles.transactionIconContainer, { borderColor: transaction.icon_color }]}>
                <Icon name={transaction.icon} size={20} color={transaction.icon_color} />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>{transaction.status}</Text>
                <Text style={styles.transactionSubtitle}>{transaction.subtitle}</Text>
              </View>
              <View style={styles.transactionAmountStatus}>
                <Text
                  style={[
                    styles.transactionAmount,
                    { color: transaction.amount >= 0 ? '#4CAF50' : '#FF5C5C' },
                  ]}
                >
                  {formatAmount(transaction.amount)}
                </Text>
                <Text style={styles.transactionStatus}>{transaction.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C', // Dark background color
    paddingHorizontal: 20,
  },
  scrollViewContent: {
    paddingBottom: 20, // Add padding at the bottom for scrollable content
    alignItems: 'center',
  },
  // Header styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#1F2937', // Slightly darker than main background
    borderBottomWidth: 0.5,
    borderBottomColor: '#333A4C',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E0E0E0',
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
    color: '#FFD700', // Gold color for points
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },

  // Current Trover Points Section
  pointsSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#1A202C', // Match main background
  },
  currentPointsText: {
    fontSize: 36, // Reduced font size
    fontWeight: 'bold',
    color: '#61AFEF', // Blue for main points
    marginBottom: 5,
    position: 'relative', // For positioning the star icon
  },
  starIcon: {
    position: 'absolute',
    right: -30, // Adjust position relative to text
    top: 5,
  },
  pointsSubtitle: {
    fontSize: 12, // Reduced font size
    color: '#C4C4C4',
  },

  // Action Buttons Row
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  actionButton: {
    backgroundColor: '#61AFEF', // Blue button
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6, // Reduced padding
    flex: 1, // Distribute space
    marginHorizontal: 5,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12, // Reduced font size
    fontWeight: 'bold',
    marginLeft: 10,
  },

  // Summary Cards Row
  summaryCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    alignSelf: 'center',
    marginBottom: 30,
  },
  summaryCard: {
    backgroundColor: '#1F2937', // Darker background for cards
    borderRadius: 15,
    padding: 20,
    flex: 1,
    marginHorizontal: 8,
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
  summaryValue: {
    fontSize: 20, // Reduced font size
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#C4C4C4',
    textAlign: 'center',
  },

  // Recent Transactions Section
  transactionsSection: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 15,
  },
  transactionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E0E0E0',
  },
  viewAllText: {
    color: '#61AFEF', // Blue "View All"
    fontSize: 14,
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8, // Reduced padding
    borderBottomWidth: 0.5,
    borderBottomColor: '#333A4C',
  },
  transactionIconContainer: {
    width: 30, // Reduced width
    height: 30, // Reduced height
    borderRadius: 20,
    backgroundColor: '#1F2937', // Icon background
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1, // Circle border
  },
  transactionDetails: {
    flex: 1, // Takes up remaining space
    minWidth: 0,
  },
  transactionTitle: {
    color: 'white',
    fontSize: 14, // Reduced font size
    fontWeight: 'bold',
    marginBottom: 2,
    flexShrink: 1,
  },
  transactionSubtitle: {
    color: '#C4C4C4',
    fontSize: 11, // Reduced font size
    flexShrink: 1,
  },
  transactionAmountStatus: {
    alignItems: 'flex-end',
    minWidth: 0,
  },
  transactionAmount: {
    fontSize: 14, // Reduced font size
    fontWeight: 'bold',
    marginBottom: 2,
  },
  transactionStatus: {
    color: '#C4C4C4',
    fontSize: 11, // Reduced font size
  },
});

export default Account;

