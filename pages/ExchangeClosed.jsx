import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  TextInput,
  Alert,
  ActivityIndicator,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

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

const ExchangeClosed = ({ route, navigation }) => {
  const params = route?.params || {};
  // Accept data passed from previous page via navigation params.
  const swappedBook = params.swappedBook || {
    titlePrimary: 'batman vengeance of bane one shot cover chuck dixon',
    titleSecondary: 'Early Transcendentals',
    coverImage: require("../assets/a_million_to_one.jpg"),
    swappedDate: 'Oct 25',
  };
  const otherUser = params.otherUser || {
    name: 'Alex',
    profilePicPlaceholder: require("../assets/babypic.png"),
  };
  const swapAgreementId = params.swapAgreementId || (params.swapAgreement && params.swapAgreement.id) || null;

  const [rating, setRating] = useState(params.initialRating || 3); // Default rating
  const [reviewText, setReviewText] = useState(params.initialReview || '');
  const [loading, setLoading] = useState(false);
  const [waitingForOther, setWaitingForOther] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const pollRef = useRef(null);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setRefreshing(false);
  }, []);

  // Resolve image sources: accept either local require (coverImage) or remote `image_url`/`image` fields
  const coverSource = swappedBook?.image_url
    ? { uri: swappedBook.image_url }
    : swappedBook?.coverImage
    ? swappedBook.coverImage
    : swappedBook?.cover
    ? { uri: swappedBook.cover }
    : require('../assets/a_million_to_one.jpg');

  const profilePicSource = otherUser?.profilePic || otherUser?.profilePicPlaceholder
    ? otherUser.profilePic || otherUser.profilePicPlaceholder
    : otherUser?.profile_pic
    ? { uri: otherUser.profile_pic }
    : require('../assets/babypic.png');

  const handleDone = async () => {
    if (!swapAgreementId) {
      console.warn('No swapAgreementId provided. Skipping API call.');
      if (navigation && navigation.goBack) navigation.goBack();
      return;
    }

    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        Alert.alert('Authentication required', 'Please login and try again.');
        setLoading(false);
        return;
      }
      const res = await apiFetch(ENDPOINTS.swapAgreementDone(swapAgreementId), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ swap_agreement: { rating, review: reviewText } }),
      });

      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      const data = await res.json();
      console.log('Done response:', data);

      // If done succeeded (either completed for one user or closed), go to My_Swap
      Alert.alert('Success', 'Done recorded.');
      if (navigation && navigation.navigate) navigation.navigate('MainTabs', { screen: 'My Swap' });
    } catch (err) {
      console.error('Failed to mark done:', err);
      Alert.alert('Error', 'Could not update swap status. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const startPollingForClosure = () => {
    if (pollRef.current) return;
    pollRef.current = setInterval(async () => {
      try {
        const res = await apiFetch(ENDPOINTS.swapAgreement(swapAgreementId));
        if (!res.ok) throw new Error('Failed to fetch agreement');
        const fresh = await res.json();
        if (fresh.status === 'closed') {
          clearInterval(pollRef.current);
          pollRef.current = null;
          Alert.alert('Success', 'Swap closed. Thank you!');
          if (navigation && navigation.goBack) navigation.goBack();
        }
      } catch (e) {
        console.warn('Polling error', e.message);
      }
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
    };
  }, []);

  const handleReportIssue = () => {
    console.log('Report an Issue pressed!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
        <Icon name="close" size={24} color="#C4C4C4" />
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
      >
        <View style={styles.checkIconContainer}>
          <Icon name="check" size={40} color="white" />
        </View>

        <Text style={styles.mainTitle}>Exchange Closed!</Text>
        <Text style={styles.subtitle}>
          You've successfully swapped{' '}
          <Text style={styles.highlightText}>
            {swappedBook.titlePrimary}: {swappedBook.titleSecondary}
          </Text>{' '}
          with {otherUser.name}.
        </Text>

        <View style={styles.card}>
          <View style={styles.bookSummaryRow}>
            <Image source={coverSource} style={styles.bookCover} />
            <View style={styles.bookDetailsContent}>
              <View style={styles.swappedWithRow}>
                <Image
                  source={profilePicSource}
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

      {/* Done Button */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0} // Adjust as needed
      >
                <TouchableOpacity
                  style={[styles.doneButton, (loading || waitingForOther) && { opacity: 0.7 }]}
                  onPress={handleDone}
                  disabled={loading || waitingForOther}
                >
                  {loading ? (
                    <ActivityIndicator color="white" />
                  ) : waitingForOther ? (
                    <Text style={styles.doneButtonText}>Waiting for other user...</Text>
                  ) : (
                    <Text style={styles.doneButtonText}>Done</Text>
                  )}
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

