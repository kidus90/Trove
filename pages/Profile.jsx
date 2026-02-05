import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiFetch, ENDPOINTS } from '../api/app';

const My_Profile = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [listings, setListings] = useState([]);
  const [swapHistory, setSwapHistory] = useState([]);
  const [savedBooks, setSavedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [listingsLoading, setListingsLoading] = useState(false);
  const [swapHistoryLoading, setSwapHistoryLoading] = useState(false);
  const [savedBooksLoading, setSavedBooksLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('My Listings');

  const fetchData = useCallback(async (isRefresh = false) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        navigation.navigate('Login');
        return;
      }

      if (isRefresh) {
        setRefreshing(true);
      }

      // Fetch all data concurrently
      const [userResponse, booksResponse, swapsResponse, savedBooksResponse] = await Promise.all([
        apiFetch(ENDPOINTS.me, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        apiFetch(ENDPOINTS.myBooks, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        apiFetch(ENDPOINTS.mySwaps, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        apiFetch(ENDPOINTS.savedBooks, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
      ]);

      // Process user info
      const userData = await userResponse.json();
      if (userResponse.ok) {
        setUser({
          id: userData.id,
          name: userData.name,
          school: 'BITS College', // Since email is @bitscollege.edu.et
          rating: userData.rating || 5.0,
          profilePic: userData.profile_pic && userData.profile_pic.length > 0 ? { uri: userData.profile_pic } : require('../assets/Profilepic.webp'),
          completedSwapsCount: userData.completed_swaps_count || 0,
          activeSwapAgreementsCount: userData.active_swap_agreements_count || 0,
          savedBooksCount: userData.saved_books_count || 0,
        });
      }

      // Process user's books
      const booksData = await booksResponse.json();
      if (booksResponse.ok) {
        const formattedBooks = booksData.map(book => ({
          id: book.id.toString(),
          title: book.title,
          author: book.author,
          status: book.status || 'Available',
          image: book.image_url ? { uri: book.image_url } : require('../assets/paradox.jpg'),
          action: 'Edit Listing',
          actionType: 'edit',
        }));
        setListings(formattedBooks);
      }

      // Process swap history
      const swapsData = await swapsResponse.json();
      if (swapsResponse.ok) {
        setSwapHistory(swapsData);
      }

      // Process saved books
      const savedBooksData = await savedBooksResponse.json();
      if (savedBooksResponse.ok) {
        setSavedBooks(savedBooksData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigation]);

  const onRefresh = useCallback(() => {
    fetchData(true);
  }, [fetchData]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  useEffect(() => {
    fetchData();
    
    // Set up periodic refresh every 2 minutes for real-time updates
    const interval = setInterval(() => {
      fetchData();
    }, 120000); // 2 minutes

    return () => clearInterval(interval);
  }, [fetchData]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#61AFEF" />
        <Text style={styles.loadingText}>Loading your profile...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>Please login to view profile</Text>
      </View>
    );
  }

  const renderListing = ({ item }) => (
    <View style={styles.listingCard}>
      <View style={styles.listingInfo}>
        <Text style={styles.bookStatus}>{item.status}</Text>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <Text style={styles.bookAuthor}>{item.author}</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>{item.action}</Text>
        </TouchableOpacity>
      </View>
      <Image source={item.image} style={styles.bookCover} />
    </View>
  );

  const renderSavedBook = ({ item }) => (
    <View style={styles.listingCard}>
      <View style={styles.listingInfo}>
        <Text style={styles.bookStatus}>Saved</Text>
        <Text style={styles.bookTitle}>{item.book.title}</Text>
        <Text style={styles.bookAuthor}>{item.book.author}</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>View Details</Text>
        </TouchableOpacity>
      </View>
      <Image source={item.book.image_url ? { uri: item.book.image_url } : require('../assets/paradox.jpg')} style={styles.bookCover} />
    </View>
  );

  const renderSwapHistory = ({ item }) => (
    <View style={styles.swapCard}>
      <View style={styles.swapHeader}>
        <Text style={styles.swapDate}>
          Completed on {new Date(item.closed_time).toLocaleDateString()}
        </Text>
      </View>
      <View style={styles.booksContainer}>
        <View style={styles.bookItem}>
          <Text style={styles.bookLabel}>You gave:</Text>
          <Text style={styles.bookTitle}>{item.book1.title}</Text>
          <Text style={styles.bookAuthor}>{item.book1.author}</Text>
          <Text style={styles.bookCondition}>{item.book1.condition}</Text>
        </View>
        <View style={styles.swapIcon}>
          <Icon name="swap-horizontal" size={24} color="#6492e8ff" />
        </View>
        <View style={styles.bookItem}>
          <Text style={styles.bookLabel}>You received:</Text>
          <Text style={styles.bookTitle}>{item.book2.title}</Text>
          <Text style={styles.bookAuthor}>{item.book2.author}</Text>
          <Text style={styles.bookCondition}>{item.book2.condition}</Text>
        </View>
      </View>
      <View style={styles.partnerInfo}>
        <Text style={styles.partnerText}>
          Swapped with: {item.user1.id === user.id ? item.user2.name : item.user1.name}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={{flex: 1}}/>
          <Text style={styles.topBarTitle}>My Profile</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Icon name="account-cog" size={35} color="white" />
          </TouchableOpacity>
        </View>

        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image source={user.profilePic} style={styles.profilePic} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileSchool}>{user.school}</Text>
            <View style={styles.ratingRow}>
              <Icon name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingText}>{user.rating}</Text>
            </View>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{user.completedSwapsCount}</Text>
            <Text style={styles.statLabel}>Books Swapped</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{user.activeSwapAgreementsCount}</Text>
            <Text style={styles.statLabel}>Active Listings</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{user.savedBooksCount}</Text>
            <Text style={styles.statLabel}>Saved Books</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {['My Listings', 'Swap History', 'Preferences'].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabText, activeTab === tab && styles.activeTab]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Listings */}
        {activeTab === 'My Listings' && (
          <FlatList
            data={listings}
            keyExtractor={(item) => item.id}
            renderItem={renderListing}
            contentContainerStyle={styles.listingsContainer}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#61AFEF']}
                tintColor="#61AFEF"
              />
            }
            ListFooterComponent={
              <>
                <Text style={styles.noMoreText}>No more active listings</Text>
                <Text style={styles.addPrompt}>Add a new book to start swapping</Text>
              </>
            }
          />
        )}

        {activeTab === 'Swap History' && (
          <FlatList
            data={swapHistory}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderSwapHistory}
            contentContainerStyle={styles.listingsContainer}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#61AFEF']}
                tintColor="#61AFEF"
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No completed swaps yet</Text>
                <Text style={styles.emptySubtext}>Your swap history will appear here</Text>
              </View>
            }
          />
        )}

        {activeTab === 'Preferences' && (
          <FlatList
            data={savedBooks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderSavedBook}
            contentContainerStyle={styles.listingsContainer}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#61AFEF']}
                tintColor="#61AFEF"
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No saved books yet</Text>
                <Text style={styles.emptySubtext}>Books you save will appear here</Text>
              </View>
            }
          />
        )}
      </View>

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddBook')}>
        <Icon name="plus" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#101622',
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#101622',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#61AFEF',
    fontSize: 16,
    marginTop: 10,
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  topBarTitle: {
    width: '85%',
    color: '#E0E0E0',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 75,
  },
  profileInfo: {
    marginLeft: 20,
    gap: 4,
  },
  profileName: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  profileSchool: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#C4C4C4',
    fontSize: 12,
    marginTop: 4,
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333A4C',
    paddingBottom: 10,
  },
  tabText: {
    color: '#C4C4C4',
    fontSize: 14,
  },
  activeTab: {
    color: '#61AFEF',
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: '#61AFEF',
    paddingBottom: 2,
  },
  listingsContainer: {
    paddingBottom: 230,
  },
  listingCard: {
    flexDirection: 'row',
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 18,
    height: 180,
    marginBottom: 15,
    alignItems: 'center',
  },
  bookCover: {
    width: 109,
    height: 164,
    borderRadius: 10,
  },
  listingInfo: {
    marginLeft: 12,
    flex: 1,
  },
  bookTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookAuthor: {
    color: '#9CA3AF',
    fontSize: 14,
    marginBottom: 8,
  },
  bookStatus: {
    height: 25,
    color: '#2563EB',
    fontSize: 14,
    lineHeight: 21,
    marginVertical: 4,
  },
  editButton: {
    backgroundColor: '#2564eb63',
    borderRadius: 10,
    width: 106,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 7,
  },
  editButtonText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '600',
  },
  noMoreText: {
    color: '#C4C4C4',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 14,
  },
  addPrompt: {
    color: '#61AFEF',
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 20,
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#61AFEF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0px 3px 5px rgba(0, 0, 0, 0.3)',
    elevation: 6,
  },
  swapCard: {
    backgroundColor: '#1A202C',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2D3748',
  },
  swapHeader: {
    marginBottom: 12,
  },
  swapDate: {
    color: '#A0AEC0',
    fontSize: 14,
  },
  booksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  bookItem: {
    flex: 1,
    alignItems: 'center',
  },
  bookLabel: {
    color: '#E2E8F0',
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  swapIcon: {
    marginHorizontal: 16,
  },
  partnerInfo: {
    borderTopWidth: 1,
    borderTopColor: '#2D3748',
    paddingTop: 8,
  },
  partnerText: {
    color: '#CBD5E0',
    fontSize: 14,
    textAlign: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    color: '#A0AEC0',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#718096',
    fontSize: 14,
    textAlign: 'center',
  },
  preferencesContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  preferencesText: {
    color: '#A0AEC0',
    fontSize: 16,
  },
});

export default My_Profile;