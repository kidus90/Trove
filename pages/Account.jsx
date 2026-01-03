import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import Coin from '../components/Coin.js';

const { width } = Dimensions.get('window');

// --- Mock Data ---
const accountData = {
  currentTroverPoints: 2450.00,
  totalTransactions: 194,
  totalSpendPoints: '12.5k', // String as it's displayed as "12.5k"
  recentTransactions: [
    {
      id: 't1',
      icon: 'swap-horizontal',
      iconColor: '#C4C4C4',
      title: 'Biology 101 Swap',
      subtitle: 'Today, 2:30 PM',
      amount: -250.00,
      status: 'Completed',
    },
    {
      id: 't2',
      icon: 'credit-card-outline',
      iconColor: '#C4C4C4',
      title: 'Account Deposit',
      subtitle: 'Yesterday, 9:15 AM',
      amount: 500.00,
      status: 'Apple Pay',
    },
    {
      id: 't3',
      icon: 'arrow-down-circle-outline', // Icon for money received
      iconColor: '#4CAF50', // Green for positive transaction
      title: 'Sold: Calc II',
      subtitle: 'Oct 24, 4:45 PM',
      amount: 150.00,
      status: 'Received',
    },
    // Add more transactions as needed
  ],
};

// Helper to format amount for display
const formatAmount = (amount) => {
  const sign = amount >= 0 ? '+' : '-';
  const absAmount = Math.abs(amount).toFixed(2);
  return `${sign} ${absAmount}`;
};

// --- Main Account Screen Component ---
const Account = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => console.log('Go back')}>
          <Icon name="arrow-left" size={24} color="#C4C4C4" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Details</Text>
        <View style={styles.coinContainer}>
          <Coin />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* Current Trover Points */}
        <View style={styles.pointsSection}>
          <Text style={styles.currentPointsText}>
            {accountData.currentTroverPoints.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
            <Icon name="star" size={24} color="#61AFEF" style={styles.starIcon} />
          </Text>
          <Text style={styles.pointsSubtitle}>Current Trover Points</Text>
        </View>

        {/* Action Buttons: Top Up & Send */}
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

        {/* Summary Cards: Total Transaction & Total Spend Points */}
        <View style={styles.summaryCardsRow}>
          <View style={styles.summaryCard}>
            <Icon name="store-outline" size={28} color="#C4C4C4" style={{ marginBottom: 10 }} />
            <Text style={styles.summaryValue}>{accountData.totalTransactions}</Text>
            <Text style={styles.summaryLabel}>Total Transaction</Text>
          </View>
          <View style={styles.summaryCard}>
            <Icon name="chart-line" size={28} color="#4CAF50" style={{ marginBottom: 10 }} />
            <Text style={styles.summaryValue}>{accountData.totalSpendPoints}</Text>
            <Text style={styles.summaryLabel}>Total spend points</Text>
          </View>
        </View>

        {/* Recent Transactions Section */}
        <View style={styles.transactionsSection}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.transactionsTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={() => console.log('View All Transactions')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {accountData.recentTransactions.map((transaction) => (
                        <TouchableOpacity key={transaction.id} style={styles.transactionItem} onPress={() => console.log('Transaction tapped:', transaction.id)}>
              <View style={[styles.transactionIconContainer, { borderColor: transaction.iconColor }]}>
                <Icon name={transaction.icon} size={20} color={transaction.iconColor} />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>{transaction.title}</Text>
                <Text style={styles.transactionSubtitle}>{transaction.subtitle}</Text>
              </View>
              <View style={styles.transactionAmountStatus}>
                <Text
                  style={[
                    styles.transactionAmount,
                    { color: transaction.amount >= 0 ? '#4CAF50' : '#FF5C5C' }, // Green for positive, Red for negative
                  ]}
                >
                  {formatAmount(transaction.amount)}
                </Text>
                <Text style={styles.transactionStatus}>{transaction.status}</Text>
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
  },
  scrollViewContent: {
    paddingBottom: 20, // Add padding at the bottom for scrollable content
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
    fontSize: 48, // Large font size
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
    fontSize: 16,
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
    paddingVertical: 12,
    flex: 1, // Distribute space
    marginHorizontal: 5,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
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
    fontSize: 28,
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
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333A4C',
  },
  transactionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F2937', // Icon background
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1, // Circle border
  },
  transactionDetails: {
    flex: 1, // Takes up remaining space
  },
  transactionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  transactionSubtitle: {
    color: '#C4C4C4',
    fontSize: 13,
  },
  transactionAmountStatus: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  transactionStatus: {
    color: '#C4C4C4',
    fontSize: 13,
  },
});

export default Account;

