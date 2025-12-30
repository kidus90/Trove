import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

// --- Mock Data ---
const swappedBook = {
  titlePrimary: 'batman vengeance of bane one shot cover chuck dixon',
  titleSecondary: 'Early Transcendentals',
  coverImage: require("../assets/batman-vengeance-of-bane-one-shot-cover-chuck-dixon.jpg"), // Placeholder for "The Berlin Girl" (image in screenshot vs text)
  // Assuming the text 'Calculus: Early Transcendentals' is the actual book swapped
  // and the image is just a generic placeholder for the card visual.
  // I will use the image from the screenshot and the text from the screenshot for book title.
  swappedDate: 'Oct 24',
};

const otherUser = {
  name: 'Alex',
  profilePicPlaceholder: require("../assets/babypic.png"), // Placeholder for Alex's circle
};

// --- Main Exchange Closed Screen Component ---
const ExchangeClosed = () => {
  const [rating, setRating] = useState(3); // Default rating
  const [reviewText, setReviewText] = useState('');

  const handleDone = () => {
    console.log('Done button pressed!');
    console.log('Rating:', rating);
    console.log('Review:', reviewText);
    // In a real app, send data to backend or navigate away.
  };

  const handleReportIssue = () => {
    console.log('Report an Issue pressed!');
    // In a real app, navigate to a report issue screen.
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Close Button */}
      <TouchableOpacity style={styles.closeButton} onPress={() => console.log('Close pressed')}>
        <Icon name="close" size={24} color="#C4C4C4" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* Success Icon */}
        <View style={styles.checkIconContainer}>
          <Icon name="check" size={40} color="white" />
        </View>

        {/* Main Title and Subtitle */}
        <Text style={styles.mainTitle}>Exchange Closed!</Text>
        <Text style={styles.subtitle}>
          You've successfully swapped{' '}
          <Text style={styles.highlightText}>
            {swappedBook.titlePrimary}: {swappedBook.titleSecondary}
          </Text>{' '}
          with {otherUser.name}.
        </Text>

        {/* Swapped Book Summary Card */}
                <View style={styles.card}>
          <View style={styles.bookSummaryRow}>
            <Image source={swappedBook.coverImage} style={styles.bookCover} />
            <View style={styles.bookDetailsContent}>
              <View style={styles.swappedWithRow}>
                <Image
                  source={otherUser.profilePicPlaceholder}
                  style={styles.profileCircle}
                  resizeMode="cover"
                />
                <Text style={styles.swappedWithText}>Swapped with {otherUser.name}</Text>
              </View>
              <Text style={styles.bookTitlePrimary}>{swappedBook.titlePrimary}</Text>
              <Text style={styles.bookTitleSecondary}>{swappedBook.titleSecondary}</Text>
              <View style={styles.dateReceivedRow}>
                <Icon name="calendar-range-outline" size={16} color="#C4C4C4" />
                <Text style={styles.dateReceivedText}>
                  {swappedBook.swappedDate} • Book Received
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Rating Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>How was your swap?</Text>
          <View style={styles.starRatingContainer}>
            {[1, 2, 3, 4, 5].map((starIndex) => (
              <TouchableOpacity key={starIndex} onPress={() => setRating(starIndex)}>
                <Icon
                  name={starIndex <= rating ? 'star' : 'star-outline'}
                  size={30}
                  color={starIndex <= rating ? '#FFD700' : '#C4C4C4'}
                  style={{ marginHorizontal: 2 }}
                />
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.reviewInput}
            placeholder="Tell us more about your experience..."
            placeholderTextColor="#888"
            multiline={true}
            numberOfLines={4}
            value={reviewText}
            onChangeText={setReviewText}
            textAlignVertical="top" // For Android to start text at top
          />
        </View>
      </ScrollView>

      {/* Done Button */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0} // Adjust as needed
      >
                <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reportIssueButton} onPress={handleReportIssue}>
          <Icon name="flag-outline" size={16} color="#C4C4C4" />
          <Text style={styles.reportIssueText}>Report an Issue</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  // Close Button
  closeButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20, // Adjust for iOS notch
    right: 20,
    zIndex: 1,
  },
  // Checkmark Icon
  checkIconContainer: {
    backgroundColor: '#333A4C', // Outer grey circle
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    // Inner blue circle
    borderWidth: 10,
    borderColor: '#61AFEF',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#C4C4C4',
    textAlign: 'center',
    marginHorizontal: 30,
    marginTop: 10,
    lineHeight: 22,
  },
  highlightText: {
    color: '#61AFEF', // Blue highlight for book title
    fontWeight: 'bold',
  },
  // Card styles (generic for summary & rating)
  card: {
    backgroundColor: '#1F2937', // Slightly darker background for cards
    borderRadius: 15,
    width: '100%',
    padding: 20,
    marginTop: 25,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E0E0E0',
    marginBottom: 15,
  },
  // Book Summary specific styles
  bookSummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookCover: {
    width: 70,
    height: 105, // Aspect ratio roughly 1:1.5
    borderRadius: 5,
    marginRight: 15,
    resizeMode: 'cover',
  },
  bookDetailsContent: {
    flex: 1,
  },
  swappedWithRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  profileCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#333A4C', // Placeholder background for user's circle
    borderColor: '#C4C4C4',
    borderWidth: 0.5,
    marginRight: 8,
  },
  swappedWithText: {
    color: '#C4C4C4',
    fontSize: 13,
  },
  bookTitlePrimary: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookTitleSecondary: {
    color: '#C4C4C4',
    fontSize: 14,
    marginBottom: 5,
  },
  dateReceivedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateReceivedText: {
    color: '#C4C4C4',
    fontSize: 13,
    marginLeft: 5,
  },
  // Rating section specific styles
  starRatingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  reviewInput: {
    backgroundColor: '#333A4C', // Dark grey for input field
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    color: 'white',
    fontSize: 15,
    minHeight: 100, // Make it tall enough for multiple lines
  },
  // Done Button
  doneButton: {
    backgroundColor: '#61AFEF', // Blue primary button
    borderRadius: 12,
    paddingVertical: 15,
    width: '90%',
    alignSelf: 'center', // Center the button horizontally
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
  doneButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Report Issue Button
  reportIssueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginBottom: 20,
  },
  reportIssueText: {
    color: '#C4C4C4',
    fontSize: 14,
    marginLeft: 8,
  },
});

export default ExchangeClosed;

