import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  StatusBar,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Coin from '../components/Coin.jsx';
import { apiFetch, ENDPOINTS } from '../api/app';

const BOOK_COVER_WIDTH = (400 * 0.9) / 2 - 20; // Roughly half of card width minus margin
const BOOK_COVER_HEIGHT = BOOK_COVER_WIDTH * 1.5; // Typical book aspect ratio

const userYou = {
  name: 'You',
  profilePic: require('../assets/Profilepic.webp'),
  book: {
    title: 'Batman vengeance of Bane',
    coverImage: { uri: 'https://via.placeholder.com/300x400/cccccc/000000?text=Batman' },
  },
};

const userAlex = {
  name: 'Alex J.',
  profilePic: require('../assets/babypic.png'),
  book: {
    title: 'The Mage in Black',
    coverImage: { uri: 'https://via.placeholder.com/300x400/cccccc/000000?text=Mage' },
  },
};

const meetupDetails = {
  location: 'Main Library Entrance',
  dateTime: 'Dec 15, 2024 at 2:30 PM',
  additionalTerms: 'Book is in mint condition.',
};

// --- Main Exchange Confirmation Component ---
const Exchange = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { swapAgreement } = route.params || {};
  const [refreshing, setRefreshing] = useState(false);
  // Completed swaps passed from other screens (e.g., ExchangeClosed)
  const [completedSwaps, setCompletedSwaps] = useState([]);

  useEffect(() => {
    const params = route.params || {};
    if (params.completed && params.swapAgreement) {
      const incoming = params.swapAgreement;
      setCompletedSwaps((prev) => {
        // avoid duplicates by id
        if (!incoming.id) return prev.concat(incoming);
        if (prev.find((s) => s.id === incoming.id)) return prev;
        return [...prev, incoming];
      });
      // remove params so re-entering doesn't duplicate
      navigation.setParams({ completed: false, swapAgreement: null });
    }
  }, [route.params]);

  // State for editing meetup details
  const [isEditing, setIsEditing] = useState(false);
  const [location, setLocation] = useState(meetupDetails.location);
  const [dateTime, setDateTime] = useState(meetupDetails.dateTime);
  const [additionalTerms, setAdditionalTerms] = useState(meetupDetails.additionalTerms);
  const [user1Acceptance, setUser1Acceptance] = useState(swapAgreement?.user1_acceptance || false);
  const [user2Acceptance, setUser2Acceptance] = useState(swapAgreement?.user2_acceptance || false);

  // Use swapAgreement data if available, else fall back to mock
  const userYouData = swapAgreement ? {
    name: swapAgreement.user1?.name || 'You',
    profilePic: require('../assets/Profilepic.webp'),
    book: {
      title: swapAgreement.book1?.title || 'Your Book',
      coverImage: { uri: swapAgreement.book1?.image_url || 'https://via.placeholder.com/300x400/cccccc/000000?text=Book+Cover' },
    },
  } : userYou;
  const userAlexData = swapAgreement ? {
    name: swapAgreement.user2?.name || 'Other User',
    profilePic: require('../assets/Profilepic.webp'),
    book: {
      title: swapAgreement.book2?.title || 'Their Book',
      coverImage: { uri: swapAgreement.book2?.image_url || 'https://via.placeholder.com/300x400/cccccc/000000?text=Book+Cover' },
    },
  } : userAlex;

  const confirmExchange = async () => {
    const token = await AsyncStorage.getItem('userToken');
    if (!token) {
      alert('Not logged in');
      return;
    }
    try {
      const response = await apiFetch(ENDPOINTS.swapAgreementConfirm(swapAgreement.id), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setUser1Acceptance(data.user1_acceptance);
        setUser2Acceptance(data.user2_acceptance);
        alert(`Exchange confirmed. Status: ${data.status}`);
        if (data.user1_acceptance && data.user2_acceptance) {
          const otherUser = swapAgreement.user1.name === 'You' ? swapAgreement.user2 : swapAgreement.user1;
          navigation.navigate('MainTabs', { screen: 'ChatList' });
        }
      } else {
        alert(data.errors ? data.errors.join(', ') : data.error || 'Error confirming');
      }
    } catch (error) {
      alert('Network error');
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setRefreshing(false);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#C4C4C4" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm Your Exchange</Text>
        <Coin />
      </View>

      {/* Completed swaps list (if any) */}
      {completedSwaps.length > 0 && (
        <View style={{ width: '100%', paddingHorizontal: 20, marginTop: 10 }}>
          <Text style={{ color: '#C4C4C4', marginBottom: 8 }}>Completed swaps</Text>
          {completedSwaps.map((s) => (
            <View key={s.id || Math.random()} style={{ backgroundColor: '#1F2937', padding: 12, borderRadius: 10, marginBottom: 8 }}>
              <Text style={{ color: 'white', fontWeight: '600' }}>{s.book1?.title || s.book?.title || 'Book A'}</Text>
              <Text style={{ color: '#C4C4C4' }}>{s.book2?.title || s.other_book?.title || 'Book B'}</Text>
            </View>
          ))}
        </View>
      )}

      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
      >
        {/* User & Book Swap Section */}
        <View style={styles.swapSection}>
          {/* User You */}
          <View style={styles.userBlock}>
            <Image source={userYouData.profilePic} style={styles.profilePic} />
            <Text style={styles.userName}>{userYouData.name}</Text>
          </View>

          {/* Swap Icon */}
          <Icon name="swap-horizontal" size={30} color="#61AFEF" style={styles.swapIcon} />
                    {/* User Alex */}
          <View style={styles.userBlock}>
            <Image source={userAlexData.profilePic} style={styles.profilePic} />
            <Text style={styles.userName}>{userAlexData.name}</Text>
          </View>
        </View>

        <View style={styles.booksContainer}>
          <Image source={userYouData.book.coverImage} style={styles.bookCover} />
          <Image source={userAlexData.book.coverImage} style={styles.bookCover} />
        </View>

        <Text style={styles.swapDescription}>
          You are swapping "{userYouData.book.title}" for "{userAlexData.book.title}".
        </Text>

        {/* Meetup Details Section */}
        <View style={styles.meetupDetailsContainer}>
          <Text style={styles.meetupDetailsTitle}>Meetup Details</Text>

          <View style={styles.detailRow}>
            <Icon name="map-marker-outline" size={24} color="#61AFEF" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Location</Text>
              {isEditing ? (
                <TextInput
                  style={styles.detailValue}
                  value={location}
                  onChangeText={setLocation}
                  placeholder="Enter location"
                />
              ) : (
                <Text style={styles.detailValue}>{location}</Text>
              )}
            </View>
          </View>

          <View style={styles.detailRow}>
            <Icon name="calendar-range-outline" size={24} color="#61AFEF" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Date & Time</Text>
              {isEditing ? (
                <TextInput
                  style={styles.detailValue}
                  value={dateTime}
                  onChangeText={setDateTime}
                  placeholder="Enter date and time"
                />
              ) : (
                <Text style={styles.detailValue}>{dateTime}</Text>
              )}
            </View>
          </View>

          <View style={styles.detailRow}>
            <Icon name="file-document-outline" size={24} color="#61AFEF" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Additional Terms</Text>
              {isEditing ? (
                <TextInput
                  style={[styles.detailValue, { height: 60 }]}
                  value={additionalTerms}
                  onChangeText={setAdditionalTerms}
                  placeholder="Enter additional terms"
                  multiline
                />
              ) : (
                <Text style={styles.detailValue}>{additionalTerms}</Text>
              )}
            </View>
          </View>
        </View>

        {/* Tip Box */}
        <View style={styles.tipBox}>
          <Text style={styles.tipText}>
            <Text style={styles.tipTextBold}>Tip:</Text> Always meet in a well-lit, public place.
          </Text>
        </View>

        {/* Acceptance Status */}
        <Text style={styles.acceptanceText}>Confirmations: {(user1Acceptance ? 1 : 0) + (user2Acceptance ? 1 : 0)}/2</Text>

        {/* Action Buttons */}
        <TouchableOpacity style={styles.confirmButton} onPress={confirmExchange}>
                      <Text style={styles.confirmButtonText}>Confirm Exchange</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
          <Text style={styles.proposeChangesText}>{isEditing ? 'Save Changes' : 'Propose Changes'}</Text>
        </TouchableOpacity>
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
    alignItems: 'center', // Center content horizontally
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
    color: '#FFD700', // Gold color
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },

  // User & Book Swap Section
  swapSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
    marginBottom: 10,
  },
  userBlock: {
   
    marginHorizontal: 20, // Space between users and swap icon
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderColor: '#C4C4C4',
    borderWidth: 1,
    marginBottom: 5,
  },
  userName: {
    color: '#E0E0E0',
    fontSize: 16,
    fontWeight: '600',
  },
  swapIcon: {
    marginHorizontal: 10,
  },
  booksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    marginTop: 20,
  },
  bookCover: {
    width: BOOK_COVER_WIDTH,
    height: BOOK_COVER_HEIGHT,
    resizeMode: 'cover',
    borderRadius: 8,
    borderColor: '#333A4C', // Subtle border
    borderWidth: 2,
    // Shadow for web
    boxShadow: '0px 4px 5px rgba(0, 0, 0, 0.2)',
    // Shadow for Android
    elevation: 8,
  },
  swapDescription: {
    color: '#C4C4C4',
    fontSize: 15,
    textAlign: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
    lineHeight: 22,
  },

  // Meetup Details Section
  meetupDetailsContainer: {
    backgroundColor: '#1F2937', // Darker background for this section
    borderRadius: 15,
    padding: 20,
    width: '90%',
    // Shadow for web
    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.3)',
    // Shadow for Android
    elevation: 10,
    marginBottom: 25,
  },
  meetupDetailsTitle: {
    color: '#E0E0E0',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Align icon and text at top
    marginBottom: 15,
  },
  detailContent: {
    marginLeft: 15,
    flex: 1, // Take up remaining space
  },
  detailLabel: {
    color: '#C4C4C4',
    fontSize: 13,
    marginBottom: 2,
  },
  detailValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },

  // Tip Box
  tipBox: {
    backgroundColor: '#28303F', // Slightly different dark grey
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    width: '90%',
    marginBottom: 30,
  },
  tipText: {
    color: '#C4C4C4',
    fontSize: 14,
    lineHeight: 20,
  },
  tipTextBold: {
    fontWeight: 'bold',
    color: '#E0E0E0',
  },

  // Acceptance Status
  acceptanceText: {
    color: '#C4C4C4',
    fontSize: 16,
    marginBottom: 10,
  },

  // Action Buttons
  confirmButton: {
    backgroundColor: '#61AFEF', // Blue for primary action
    borderRadius: 12,
    paddingVertical: 15,
    width: '90%',
    alignItems: 'center',
    marginBottom: 15,
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  proposeChangesText: {
    color: '#61AFEF', // Blue for secondary action
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 10,
  },
});

export default Exchange;

