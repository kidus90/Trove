import React, { useState, useEffect, useCallback } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
} from "react-native";

import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import Coin from "../components/Coin.jsx";
import { apiFetch, ENDPOINTS } from '../api/app';

const CARD_WIDTH = 300;
const CARD_IMAGE_WIDTH = 234;
const CARD_IMAGE_HEIGHT = 360;

const My_Swap = () => {
  const navigation = useNavigation();
  const [books, setBooks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchBooks();
    }, [])
  );

  const fetchBooks = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        setError('No authentication token found');
        setLoading(false);
        return;
      }

      const response = await apiFetch(ENDPOINTS.books, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }

      const data = await response.json();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchBooks();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleSwapAction = async (actionType) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const currentBook = books[currentIndex];

      if (!token || !currentBook) return;

      const response = await apiFetch(ENDPOINTS.swapAction(currentBook.id), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action_type: actionType
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to record action');
      }

      const result = await response.json();

      // If the backend reports a mutual match, navigate to the Exchange screen
      if (result.match_found) {
        navigation.navigate('Exchange', {
          swapAgreement: result.swap_agreement,
        });
      }

      // Move to next book
      handleNextBook();
    } catch (err) {
      console.error('Error recording swap action:', err);
      // Still move to next book even if API call fails
      handleNextBook();
    }
  };

  const handleNextBook = () => {
    if (currentIndex < books.length - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    } else {
      // No more books
      setCurrentIndex(books.length);
    }
  };

  const hasBooksLeft = currentIndex < books.length;
  const currentBook = hasBooksLeft ? books[currentIndex] : null;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#101622" />
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Icon name="book-open-variant" size={24} color="#6492e8ff" />
            <Text style={styles.headerTitle}>Trove</Text>
          </View>
          <View style={styles.headerRight}>
            <Coin />
          </View>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6492e8ff" />
          <Text style={styles.loadingText}>Loading books...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#101622" />
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Icon name="book-open-variant" size={24} color="#6492e8ff" />
            <Text style={styles.headerTitle}>Trove</Text>
          </View>
          <View style={styles.headerRight}>
            <Coin />
          </View>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchBooks}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101622" />

      <ScrollView
        style={{ flex: 1, width: '100%' }}
        contentContainerStyle={{ alignItems: 'center', paddingBottom: 30 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
      >

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Icon name="book-open-variant" size={24} color="#6492e8ff" />
            <Text style={styles.headerTitle}>Trove</Text>
          </View>
          <View style={styles.headerRight}>
            <Coin />
          </View>
        </View>

        {hasBooksLeft ? (
          <>
            {/* Card */}
            <View style={styles.card}>
              <TouchableOpacity style={styles.infoButton}>
                <Icon name="information-outline" size={20} color="#C4C4C4" />
              </TouchableOpacity>
              <LinearGradient
                colors={["#FFFFFFCF", "#FFFFFF00"]}
                style={styles.gradientOverlay}
              />

              <View style={styles.imageWrapper}>
                <Image
                  source={{ uri: currentBook.image_url }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
              </View>

              <View style={styles.userInfoOverlay}>
                <View style={styles.userRow}>
                  <Image
                    source={require("../assets/babypic.png")}
                    style={styles.userProfilePic}
                  />
                  <View style={styles.userInfoText}>
                    <Text style={styles.userName}>{currentBook.owner?.name || 'Unknown User'}</Text>
                    <Text style={styles.userDistance}>• Available</Text>
                  </View>
                </View>
                <View style={styles.bookOverlayDetails}>
                  <Text style={styles.bookTitle}>{currentBook.title}</Text>
                  <Text style={styles.bookAuthor}>{currentBook.author}</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.conditionTag}>
              <Text style={styles.conditionText}>
                {currentBook.condition === 0 ? 'Poor' : 
                 currentBook.condition === 1 ? 'Fair' : 
                 currentBook.condition === 2 ? 'Good' : 
                 currentBook.condition === 3 ? 'Very Good' : 
                 currentBook.condition === 4 ? 'Like New' : 'Unknown'}
              </Text>
            </TouchableOpacity>

            <View style={styles.actionButtonsContainer}>
              <TouchableOpacity
                style={[styles.actionButton, styles.actionButtonRed]}
                onPress={() => handleSwapAction('dislike')}
              >
                <Icon name="close" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.actionButtonBlue,
                  styles.actionButtonLarge,
                ]}
                onPress={() => handleSwapAction('like')}
              >
                <Icon name="heart-outline" size={32} color="white" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.actionButtonYellow]}
                onPress={() => handleSwapAction('saved')}
              >
                <Icon name="star-outline" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.noBooksContainer}>
            <Text style={styles.noBooksText}>
              Sorry, there are currently no available books to swap.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101622",
    alignItems: "center",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 8,
    paddingTop: 18,
    paddingHorizontal: 15,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E0E0E0",
    marginLeft: 8,
  },
  card: {
    backgroundColor: "#333A4C",
    borderRadius: 15,
    width: CARD_WIDTH,
    height: 452,
    overflow: "visible",
    boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.3)",
    elevation: 10,
    marginTop: 15,
    alignItems: "center",
    paddingVertical: 10,
  },
  infoButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 15,
    padding: 5,
  },
  imageWrapper: {
    backgroundColor: "#fff",
    borderRadius: 15,
    boxShadow: "0px 0px 10px rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    marginTop: 20,
    elevation: 8,
  },
  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: CARD_IMAGE_HEIGHT + 50,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  cardImage: {
    width: CARD_IMAGE_WIDTH,
    height: CARD_IMAGE_HEIGHT,
    borderRadius: 15,
  },
  userInfoOverlay: {
    position: "absolute",
    bottom: 8,
    left: 8,
    right: 20,
    borderRadius: 12,
    padding: 12,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  userProfilePic: {
    width: 50,
    height: 50,
    borderRadius: 99,
    borderColor: "white",
    borderWidth: 1,
    marginRight: 8,
  },
  userInfoText: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  userName: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
    marginRight: 4,
  },
  userDistance: {
    color: "#D0D0D0",
    fontSize: 12,
  },
  bookOverlayDetails: {
    marginTop: 5,
  },
  bookTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  bookAuthor: {
    color: "#D0D0D0",
    fontSize: 14,
  },
  conditionTag: {
    backgroundColor: "#27406B",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginTop: 16,
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: "#1F72CD",
  },
  conditionText: {
    color: "#1B64B4",
    fontSize: 14,
    fontWeight: "600",
  },
  actionButtonsContainer: {
    flexDirection: "row",
    width: CARD_WIDTH,
    maxWidth: "92%",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginTop: 10,
    alignSelf: 'center',
  },
  actionButton: {
    width: 61,
    height: 61,
    borderRadius: 99,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0px 3px 5px rgba(0, 0, 0, 0.2)",
    elevation: 5,
  },
  actionButtonRed: {
    backgroundColor: "#FF5C5C",
  },
  actionButtonBlue: {
    backgroundColor: "#61AFEF",
  },
  actionButtonYellow: {
    backgroundColor: "#FFD700",
  },
  actionButtonLarge: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#E0E0E0",
    fontSize: 18,
    marginTop: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  errorText: {
    color: "#FF5C5C",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#6492e8ff",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  noBooksContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  noBooksText: {
    color: "#E0E0E0",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 50,
  },
});

export default My_Swap;