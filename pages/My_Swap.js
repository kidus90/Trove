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
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const CARD_IMAGE_HEIGHT = CARD_WIDTH * 1.3;

// --- Mock Data ---
const bookData = {
  coverImage: require('../assets/batman-vengeance-of-bane-one-shot-cover-chuck-dixon.jpg'),
  userProfilePic: require('../assets/babypic.png'),
  userName: 'Janesmith',
  distance: '2 mi away',
  title: 'The Midnight Library',
  author: 'Matt Haig',
  condition: 'Like new',
};

const My_Swap = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Main Content Card */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.infoButton}>
          <Icon name="information-outline" size={20} color="#C4C4C4" />
        </TouchableOpacity>

        {/* Single Cover Image */}
        <Image source={bookData.coverImage} style={styles.cardImage} />

        {/* Overlay: User + Book Info */}
        <View style={styles.userInfoOverlay}>
          <View style={styles.userRow}>
            <Image source={bookData.userProfilePic} style={styles.userProfilePic} />
            <View style={styles.userInfoText}>
              <Text style={styles.userName}>{bookData.userName}</Text>
              <Text style={styles.userDistance}>• {bookData.distance}</Text>
            </View>
          </View>

          <View style={styles.bookOverlayDetails}>
            <Text style={styles.bookTitle}>{bookData.title}</Text>
            <Text style={styles.bookAuthor}>{bookData.author}</Text>
          </View>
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
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#333A4C',
    borderRadius: 15,
    width: CARD_WIDTH,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  infoButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 15,
    padding: 5,
  },
  cardImage: {
    width: '100%',
    height: CARD_IMAGE_HEIGHT,
    resizeMode: 'cover',
    borderRadius: 15,
  },
  userInfoOverlay: {
    position: 'absolute',
    bottom: CARD_IMAGE_HEIGHT * 0.05,
    left: 15,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    padding: 12,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
  bookOverlayDetails: {
    marginTop: 4,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  bookAuthor: {
    fontSize: 14,
    color: '#D0D0D0',
  },
  conditionTag: {
    backgroundColor: '#61AFEF',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginTop: 20,
    alignSelf: 'flex-start',
    marginLeft: width * 0.05,
  },
  conditionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '70%',
    marginTop: 30,
  },
  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  actionButtonRed: {
    backgroundColor: '#FF5C5C',
  },
  actionButtonBlue: {
    backgroundColor: '#61AFEF',
  },
  actionButtonYellow: {
    backgroundColor: '#FFD700',
  },
  actionButtonLarge: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
});

export default My_Swap;
