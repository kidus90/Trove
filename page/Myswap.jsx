import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'; // Expo-friendly icons

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9; // Adjust as needed
const CARD_IMAGE_HEIGHT = CARD_WIDTH * 1.3; // Aspect ratio for comic covers

// --- Mock Data ---
const currentUser = {
  coins: 2450,
};

const bookData = {
  coverImage: 'assets/batman-vengeance-of-bane-one-shot-cover-chuck-dixon.jpg',
  userProfilePic: 'assets/babypic.png', // Placeholder for user profile pic
  userName: 'Janesmith',
  distance: '2 mi away',
  title: 'The Midnight Library',
  author: 'Matt Haig',
  condition: 'Like new',
};

// --- Main App Component ---
const Myswap = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Icon name="book-open-page-variant" size={24} color="#C4C4C4" />
          <Text style={styles.headerTitle}>Trove</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.coinContainer}>
            <Icon name="currency-usd" size={18} color="#FFD700" />
            <Text style={styles.coinText}>{currentUser.coins.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      {/* Main Content Card */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.infoButton}>
          <Icon name="information-outline" size={20} color="#C4C4C4" />
        </TouchableOpacity>
        <Image source={{ uri: bookData.coverImage }} style={styles.cardImage} />

        {/* User Info Overlay */}
        <View style={styles.userInfoOverlay}>
          <Image source={{ uri: bookData.userProfilePic }} style={styles.userProfilePic} />
          <View style={styles.userInfoText}>
            <Text style={styles.userName}>{bookData.userName}</Text>
            <Text style={styles.userDistance}>{bookData.distance}</Text>
          </View>
        </View>

        {/* Book Details */}
        <View style={styles.bookDetails}>
                      <Text style={styles.bookTitle}>{bookData.title}</Text>
          <Text style={styles.bookAuthor}>{bookData.author}</Text>
        </View>
      </View>

      {/* Condition Tag */}
      <TouchableOpacity style={styles.conditionTag}>
        <Text style={styles.conditionText}>{bookData.condition}</Text>
      </TouchableOpacity>

      {/* Action Buttons */}
      <View style={styles.actionButtonsContainer}>
        <TouchableOpacity style={[styles.actionButton, styles.actionButtonRed]}>
          <Icon name="close" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.actionButtonBlue, styles.actionButtonLarge]}>
          <Icon name="heart-outline" size={32} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.actionButtonYellow]}>
          <Icon name="star-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="compass-outline" size={24} color="#C4C4C4" />
          <Text style={styles.navText}>Explore</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="book-open-outline" size={24} color="#C4C4C4" />
          <Text style={styles.navText}>My Books</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="swap-horizontal" size={24} color="#61AFEF" />
          <Text style={[styles.navText, styles.navTextActive]}>My Swap</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="message-outline" size={24} color="#C4C4C4" />
          <Text style={styles.navText}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="account-outline" size={24} color="#C4C4C4" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
        backgroundColor: '#1A202C', // Dark background color
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  // Header
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E0E0E0',
    marginLeft: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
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
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },

  // Main Card
  card: {
    backgroundColor: '#333A4C', // Slightly lighter grey for the card
    borderRadius: 15,
    width: CARD_WIDTH,
    marginTop: 20,
    overflow: 'hidden', // Essential for image and overlay to stay within bounds
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 10,
  },
  infoButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1, // Ensure it's above the image
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 15,
    padding: 5,
  },
  cardImage: {
    width: '100%',
    height: CARD_IMAGE_HEIGHT,
    resizeMode: 'cover',
    borderRadius: 15, // Apply to image as well if it's the top layer
  },
  userInfoOverlay: {
    position: 'absolute',
    bottom: CARD_IMAGE_HEIGHT * 0.05, // Adjust as needed
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Semi-transparent black
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  userProfilePic: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderColor: 'white',
    borderWidth: 1,
    marginRight: 8,
  },
  userInfoText: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  userName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    marginRight: 4,
  },
  userDistance: {
    color: '#D0D0D0',
    fontSize: 12,
  },
  bookDetails: {
    padding: 15,
    paddingTop: 10, // Adjust for spacing below image
  },
  bookTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  bookAuthor: {
    fontSize: 16,
    color: '#C4C4C4',
  },

  // Condition Tag
  conditionTag: {
    backgroundColor: '#61AFEF', // Blue background
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginTop: 20,
    alignSelf: 'flex-start', // Align to left side
    marginLeft: width * 0.05, // Same as card margin
  },
  conditionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },

  // Action Buttons
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '70%', // Adjust width to spread buttons
    marginTop: 30,
    marginBottom: 20,
  },
  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Shadow for Android
    elevation: 5,
  },
  actionButtonRed: {
    backgroundColor: '#FF5C5C', // Red for X
  },
  actionButtonBlue: {
    backgroundColor: '#61AFEF', // Blue for Heart
  },
  actionButtonYellow: {
    backgroundColor: '#FFD700', // Yellow for Star
  },
  actionButtonLarge: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  // Bottom Navigation
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: '#1F2937', // Darker background for nav bar
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#333A4C',
  },
  navItem: {
    alignItems: 'center',
    padding: 5,
  },
  navText: {
    fontSize: 12,
    color: '#C4C4C4',
    marginTop: 4,
  },
  navTextActive: {
    color: '#61AFEF', // Active blue color
    fontWeight: 'bold',
  },
});

export default Myswap;


