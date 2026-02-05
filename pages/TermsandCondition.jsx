import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Alert, // Using Alert for a simple user notification
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

const TermsAndConditionsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { name, email, password, password_confirmation } = route.params || {};
  const [isAgreed, setIsAgreed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleAcceptContinue = async () => {
    if (isAgreed) {
      try {
        const response = await apiFetch(ENDPOINTS.users, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user: {
              name: name,
              email: email,
              password: password,
              password_confirmation: password_confirmation,
            },
          }),
        });
        const data = await response.json();
        if (response.ok) {
          Alert.alert('Success', 'Account created successfully!');
          navigation.navigate("Login");
        } else {
          Alert.alert('Error', data.errors.join(', '));
        }
      } catch (error) {
        Alert.alert('Error', 'Network error');
      }
    } else {
      Alert.alert('Agreement Required', 'Please agree to the Terms of Service and Privacy Policy to continue.');
    }
  };

  const handleDecline = () => {
    // In a real app, you would typically navigate back or close the modal/screen
    console.log('User declined Terms & Conditions.');
    Alert.alert('Declined', 'You have declined the Terms & Conditions.');
    // Example: navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Sets the status bar style for a dark background */}
      <StatusBar barStyle="light-content" backgroundColor={styles.safeArea.backgroundColor} />

      <View style={styles.container}>

        {/* Main Instruction Title */}
        <Text style={styles.mainInstructionTitle}>
          Please review the rules for swapping books on Trove.
        </Text>

        {/* Scrollable Content Area for Terms */}
        <ScrollView
          style={styles.contentScrollView}
          contentContainerStyle={styles.contentScrollViewContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                setRefreshing(false);
              }}
              tintColor="#fff"
            />
          }
        >
          <View style={styles.termsCard}>
            {/* Section 1: Introduction to 'Trover Points' */}
            <View style={styles.termsSection}>
              <Text style={styles.sectionTitle}>1. Introduction to 'Trover Points'</Text>
              <Text style={styles.sectionText}>
                Trover Points are the currency of our exchange. Points are earned by listing books
                and completing trades. Abuse of the point system, including artificial inflation of
                points or fraudulent trades, may result in immediate account suspension.
              </Text>
            </View>

            {/* Section 2: Book Condition Standards */}
            <View style={styles.termsSection}>
              <Text style={styles.sectionTitle}>2. Book Condition Standards</Text>
              <Text style={styles.sectionText}>
                All books listed must be in readable condition. Significant damage (water damage, torn
                pages, excessive highlighting) must be disclosed in the listing description. We reserve
                the right to remove listings that do not meet our quality standards.
              </Text>
            </View>

            {/* Section 3: Safe Exchange Practices */}
            <View style={styles.termsSection}>
              <Text style={styles.sectionTitle}>3. Safe Exchange Practices</Text>
              <Text style={styles.sectionText}>
                Specific guidelines regarding safe exchange practices, communication, and dispute
                resolution are detailed here to ensure a smooth and secure experience for all users.
              </Text>
            </View>
          </View>

          {/* Last Updated Timestamp */}
          <Text style={styles.lastUpdatedText}>Last updated: October 24, 2023</Text>
        </ScrollView>

        {/* Agreement Checkbox and Text */}
        <View style={styles.agreementWrapper}>
          <TouchableOpacity onPress={() => setIsAgreed(!isAgreed)} style={styles.checkboxTouchTarget}>
            <View style={[styles.checkbox, isAgreed && styles.checkboxChecked]}>
              {isAgreed && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>
          <Text style={styles.agreementText}>
            I agree to the <Text style={styles.linkText}>Terms of Service</Text> and{' '}
            <Text style={styles.linkText}>Privacy Policy</Text>
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.buttonBase, styles.declineButton]} onPress={handleDecline}>
            <Text style={styles.declineButtonText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.buttonBase, styles.acceptButton, !isAgreed && styles.acceptButtonDisabled]}
            onPress={handleAcceptContinue}
          >
            <Text style={styles.acceptButtonText}>Continue</Text>
            <Text style={styles.acceptButtonArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A0A1F', 
  },
  container: {
    flex: 1,
    paddingHorizontal: 20, 
  },
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    marginBottom: 10,
  },
  headerIconContainer: {
    paddingRight: 15,
  },
  headerArrow: {
fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'normal',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1, 
    textAlign: 'center',
    marginLeft: -40, 
  },
  paginationDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
  },
  inactiveDot: {
    backgroundColor: '#3A3A5E',
  },
  activeDot: {
    backgroundColor: '#3498DB',
    width: 24,
  },

  mainInstructionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 25,
    lineHeight: 32,
  },

  contentScrollView: {
    flex: 1, 
  },
  contentScrollViewContent: {
    paddingBottom: 20,
  },
  termsCard: {
    backgroundColor: '#1E1E3F', 
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  termsSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#CCCCCC', 
    lineHeight: 22,
  },
  lastUpdatedText: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 20,
  },
  // Agreement Checkbox Styles
  agreementWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start', 
    marginBottom: 25,
    paddingHorizontal: 5,
  },
  checkboxTouchTarget: {
    paddingRight: 10, 
    paddingVertical: 2, 
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#3498DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2, 
  },
  checkboxChecked: {
    backgroundColor: '#3498DB', 
  },
  checkmark: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  agreementText: {
    fontSize: 14,
    color: '#CCCCCC',
    flexShrink: 1,
    lineHeight: 20,
  },
  linkText: {
    color: '#3498DB',
    fontWeight: 'bold',
  },
  // Button Styles
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderTopWidth: StyleSheet.hairlineWidth, 
    borderTopColor: '#3A3A5E', 
    backgroundColor: '#0A0A1F', 
  },
  buttonBase: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    flexDirection: 'row',
  },
  declineButton: {
    backgroundColor: 'transparent',
    borderColor: '#3498DB',
    borderWidth: 1,
  },
  declineButtonText: {
    fontSize: 16,
    color: '#3498DB',
    fontWeight: 'bold',
  },
  acceptButton: {
    backgroundColor: '#3498DB', 
  },
  acceptButtonDisabled: {
    backgroundColor: '#206BA8', 
    opacity: 0.7, 
  },
  acceptButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginRight: 8, 
  },
  acceptButtonArrow: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default TermsAndConditionsScreen;