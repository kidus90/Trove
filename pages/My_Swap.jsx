import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import Coin from "../components/Coin.js";

const CARD_WIDTH = 300;
const CARD_IMAGE_WIDTH = 234;
const CARD_IMAGE_HEIGHT = 360;

const bookData = [
  {
    coverImage: require("../assets/batman-vengeance-of-bane-one-shot-cover-chuck-dixon.jpg"),
    userProfilePic: require("../assets/babypic.png"),
    userName: "Janesmith",
    distance: "2 mi away",
    title: "The Midnight Library",
    author: "Matt Haig",
    condition: "Like New",
  },
  {
    coverImage: require("../assets/batman-vengeance-of-bane-one-shot-cover-chuck-dixon.jpg"),
    userProfilePic: require("../assets/babypic.png"),
    userName: "banana",
    distance: "1 mi away",
    title: "The Midnight Library",
    author: "Matt Haig",
    condition: "Used",
  },
  {
    coverImage: require("../assets/a_million_to_one.jpg"),
    userProfilePic: require("../assets/babypic.png"),
    userName: "banana",
    distance: "1 mi away",
    title: "A Million to One",
    author: "Angelina anudo",
    condition: "Used",
  },
];

const My_Swap = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextBook = () => {
    if (currentIndex < bookData.length) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  const hasBooksLeft = currentIndex < bookData.length;
  const currentBook = hasBooksLeft ? bookData[currentIndex] : null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101622" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Icon name="book-open-page-variant" size={24} color="#C4C4C4" />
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
                source={currentBook.coverImage}
                style={styles.cardImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.userInfoOverlay}>
              <View style={styles.userRow}>
                <Image
                  source={currentBook.userProfilePic}
                  style={styles.userProfilePic}
                />
                <View style={styles.userInfoText}>
                  <Text style={styles.userName}>{currentBook.userName}</Text>
                  <Text style={styles.userDistance}>• {currentBook.distance}</Text>
                </View>
              </View>
              <View style={styles.bookOverlayDetails}>
                <Text style={styles.bookTitle}>{currentBook.title}</Text>
                <Text style={styles.bookAuthor}>{currentBook.author}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.conditionTag}>
            <Text style={styles.conditionText}>{currentBook.condition}</Text>
          </TouchableOpacity>

          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonRed]}
              onPress={handleNextBook}
            >
              <Icon name="close" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.actionButtonBlue,
                styles.actionButtonLarge,
              ]}
              onPress={handleNextBook}
            >
              <Icon name="heart-outline" size={32} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonYellow]}
              onPress={handleNextBook}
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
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
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 0 },
    alignItems: "center",
    shadowOpacity: 0.2,
    shadowRadius: 10,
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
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