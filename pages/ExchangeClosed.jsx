import React, { useState, useEffect } from 'react';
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
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- Mock Data ---
const swappedBook = {
  titlePrimary: 'batman vengeance of bane one shot cover chuck dixon',
  titleSecondary: 'Early Transcendentals',
  coverImage: require("../assets/a_million_to_one.jpg"), 
  swappedDate: 'Oct 25',
};

const otherUser = {
  name: 'Alex',
  profilePicPlaceholder: require("../assets/babypic.png"), 
};

// --- Main Exchange Closed Screen Component ---
const ExchangeClosed = ({ route, navigation }) => {
  const [rating, setRating] = useState(3); // Default rating
  const [reviewText, setReviewText] = useState('');

  // UI state populated from route params or fallbacks
  const [book, setBook] = useState(swappedBook);
  const [other, setOther] = useState(otherUser);

  useEffect(() => {
    const params = route?.params;
    console.log('ExchangeClosed route.params:', params);
    const passed = params?.swapAgreement || params?.swap;
    if (passed) {
      const bookFromPassed = passed.book2 || passed.book || passed.book_details || passed.book2_id ? {
        titlePrimary: passed.book2?.title || passed.book2_title || passed.book?.title || swappedBook.titlePrimary,
        titleSecondary: passed.book2?.author || passed.book2?.edition || swappedBook.titleSecondary,
        coverImage: passed.book2?.image_url || passed.book?.image_url || swappedBook.coverImage,
        swappedDate: passed.closed_time || swappedBook.swappedDate,
      } : (passed.book1 || swappedBook);

      const otherFromPassed = passed.user2 || passed.other_user || passed.user || otherUser;

      const mappedBook = {
        titlePrimary: bookFromPassed.title || bookFromPassed.titlePrimary || swappedBook.titlePrimary,
        titleSecondary: bookFromPassed.author || bookFromPassed.titleSecondary || swappedBook.titleSecondary,
        coverImage: bookFromPassed.image_url || bookFromPassed.coverImage || swappedBook.coverImage,
        swappedDate: bookFromPassed.swappedDate || bookFromPassed.closed_time || swappedBook.swappedDate,
      };

      const mappedOther = {
        name: otherFromPassed.name || otherFromPassed.username || otherUser.name,
        profilePicPlaceholder: otherFromPassed.profile_pic || otherFromPassed.profilePic || otherUser.profilePicPlaceholder,
      };

      setBook(mappedBook);
      setOther(mappedOther);
    }
  }, [route]);

  const [loading, setLoading] = useState(false);

  const handleDone = async () => {
    const params = route?.params || {};
    const swap = params?.swapAgreement || params?.swap;
    const swapId = swap?.id || params?.swapAgreementId || params?.id;
    let token = params?.userToken;
    if (!token) {
      try {
        token = await AsyncStorage.getItem('userToken');
      } catch (e) {
        console.warn('Failed to read token from AsyncStorage', e);
      }
    }

    console.log('Done pressed — rating:', rating, 'review:', reviewText, 'swapId:', swapId);

    if (!swapId) {
      navigation.navigate('MySwap');   // <-- updated
      return;
    }
    if (!token) {
      alert('Not authenticated. Please login and try again.');
      return;
    }

    setLoading(true);
    try {
      const API_BASE = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';
      const res = await fetch(`${API_BASE}/swap_agreements/${swapId}/confirm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rating, review: reviewText }),
      });

      const data = await res.json();
      if (res.ok) {
        console.log('Done response:', data);
        const returnedSwap = data.swap_agreement || swap;
        // navigate to the tab navigator and open the My Books tab, passing the completed swap
        navigation.navigate('MainTabs', { screen: 'My Books', params: { completedSwap: returnedSwap, userToken: token } });
      } else {
        console.warn('Error from server:', data);
        alert(data.errors ? data.errors.join(', ') : data.error || 'Failed to submit');
      }
    } catch (err) {
      console.warn('Network error submitting done:', err);
      alert('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleReportIssue = () => {
    console.log('Report an Issue pressed!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
        <Icon name="close" size={24} color="#C4C4C4" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.checkIconContainer}>
          <Icon name="check" size={40} color="white" />
        </View>

        <Text style={styles.mainTitle}>Exchange Closed!</Text>
        <Text style={styles.subtitle}>
          You've successfully swapped{' '}
          <Text style={styles.highlightText}>
            {book.titlePrimary}: {book.titleSecondary}
          </Text>{' '}
          with {other.name}.
        </Text>

        <View style={styles.card}>
          <View style={styles.bookSummaryRow}>
            <Image
              source={typeof book.coverImage === 'string' ? { uri: book.coverImage } : book.coverImage}
              style={styles.bookCover}
            />
            <View style={styles.bookDetailsContent}>
              <View style={styles.swappedWithRow}>
                <Image
                  source={typeof other.profilePicPlaceholder === 'string' ? { uri: other.profilePicPlaceholder } : other.profilePicPlaceholder}
                  style={styles.profileCircle}
                  resizeMode="cover"
                />
                <Text style={styles.swappedWithText}>Swapped with {other.name}</Text>
              </View>
              <Text style={styles.bookTitlePrimary}>{book.titlePrimary}</Text>
              <Text style={styles.bookTitleSecondary}>{book.titleSecondary}</Text>
              <View style={styles.dateReceivedRow}>
                <Icon name="calendar-range-outline" size={16} color="#C4C4C4" />
                <Text style={styles.dateReceivedText}>
                  {book.swappedDate} • Book Received
                </Text>
              </View>
            </View>
          </View>
        </View>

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
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableOpacity style={styles.doneButton} onPress={handleDone} disabled={loading}>
          <Text style={styles.doneButtonText}>{loading ? 'Saving...' : 'Done'}</Text>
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
    // Shadow for web
    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.3)',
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

