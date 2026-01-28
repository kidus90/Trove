import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const listings = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    status: 'Available',
    image: require('../assets/paradox.jpg'),
    action: 'Edit Listing',
    actionType: 'edit',
  },
  {
    id: '2',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    status: 'Pending Swap',
    image: require('../assets/a_million_to_one.jpg'),
    action: 'View Details',
    actionType: 'view',
  },
  {
    id: '3',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    status: 'Pending Swap',
    image: require('../assets/a_million_to_one.jpg'),
    action: 'View Details',
    actionType: 'view',
  },
];

const user = {
  name: 'Alex Green',
  school: 'Northwestern University',
  rating: 4.8,
  profilePic: require('../assets/Profilepic.webp'),
};

const My_Profile = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('My Listings');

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
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Books Swapped</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>Active Listings</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>21</Text>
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
            ListFooterComponent={
              <>
                <Text style={styles.noMoreText}>No more active listings</Text>
                <Text style={styles.addPrompt}>Add a new book to start swapping</Text>
              </>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
});

export default My_Profile;