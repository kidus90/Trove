import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert, // Using Alert for a simple user notification
} from 'react-native';

const TermsAndConditionsScreen = () => {
  const [isAgreed, setIsAgreed] = useState(false);

  const handleAcceptContinue = () => {
    if (isAgreed) {
      // In a real app, you would navigate to the next screen here
      console.log('User accepted Terms & Conditions and is continuing...');
      Alert.alert('Success', 'Terms accepted! Proceeding...');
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
        {/* Header Section */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleDecline} style={styles.headerIconContainer}>
            {/* Using a simple text arrow; consider an icon library for better visuals */}
            <Text style={styles.headerArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Terms & Conditions</Text>
          <View style={styles.paginationDots}>
            <View style={[styles.dot, styles.inactiveDot]} />
            <View style={[styles.dot, styles.activeDot]} />
            <View style={[styles.dot, styles.inactiveDot]} />
          </View>
        </View>

        {/* Main Instruction Title */}
        <Text style={styles.mainInstructionTitle}>
          Please review the rules for swapping books on Trove.
        </Text>

        {/* Scrollable Content Area for Terms */}
        <ScrollView
          style={styles.contentScrollView}
          contentContainerStyle={styles.contentScrollViewContent}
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
                {/* The actual content for this section is not visible in the image,
                    so placeholder text is used. */}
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
            disabled={!isAgreed} // Disable if not agreed
          >
            <Text style={styles.acceptButtonText}>Accept & Continue</Text>
            {/* Using a simple text arrow; consider an icon library for better visuals */}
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
    backgroundColor: '#0A0A1F', // Dark background color from image
  },
  container: {
    flex: 1,
    paddingHorizontal: 20, // General horizontal padding for content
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
    paddingRight: 15, // Space between arrow and title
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
    flex: 1, // Allows title to take available space
    textAlign: 'center',
    marginLeft: -40, // Adjust to visually center the title despite the arrow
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
    backgroundColor: '#3A3A5E', // A darker blue/purple for inactive dots
  },
  activeDot: {
    backgroundColor: '#3498DB', // A bright blue for the active dot
    width: 24, // Wider active dot as seen in the image
  },
  // Main Instruction Title Styles
  mainInstructionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 25,
    lineHeight: 32, // Adjust for readability
  },
  // Scrollable Content Styles
  contentScrollView: {
    flex: 1, // Allows it to take available space
  },
  contentScrollViewContent: {
    paddingBottom: 20, // Space at the bottom of the scroll view
  },
  termsCard: {
    backgroundColor: '#1E1E3F', // Slightly lighter dark background for the card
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
    color: '#CCCCCC', // Light gray for body text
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
    alignItems: 'flex-start', // Align checkbox and text top
    marginBottom: 25,
    paddingHorizontal: 5, // Slight padding to match visual
  },
  checkboxTouchTarget: {
    paddingRight: 10, // Space between checkbox and text
    paddingVertical: 2, // Make touch target easier
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#3498DB', // Blue border for checkbox
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2, // Adjust vertical alignment with text
  },
  checkboxChecked: {
    backgroundColor: '#3498DB', // Blue fill when checked
  },
  checkmark: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  agreementText: {
    fontSize: 14,
    color: '#CCCCCC',
    flexShrink: 1, // Allows text to wrap
    lineHeight: 20,
  },
  linkText: {
    color: '#3498DB', // Blue for clickable links
    fontWeight: 'bold',
  },
  // Button Styles
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderTopWidth: StyleSheet.hairlineWidth, // Thin line above buttons
    borderTopColor: '#3A3A5E', // Match inactive dot color for subtle separator
    backgroundColor: '#0A0A1F', // Ensure buttons background matches container
  },
  buttonBase: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8, // Space between buttons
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
    backgroundColor: '#3498DB', // Primary blue for accept button
  },
  acceptButtonDisabled: {
    backgroundColor: '#206BA8', // Darker blue when disabled
    opacity: 0.7, // Visual cue for disabled
  },
  acceptButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginRight: 8, // Space between text and arrow
  },
  acceptButtonArrow: {
    fontSize: 18, // Slightly smaller arrow for button
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default TermsAndConditionsScreen;