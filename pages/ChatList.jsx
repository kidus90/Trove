import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// --- SAMPLE DATA ---
const NEW_MATCHES = [
  {
    id: "1",
    name: "Sarah Jenkins",
    type: "Wants",
    subject: "Intro to Biology",
    time: "2h ago",
    online: true,
    image: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    id: "2",
    name: "Mike Chen",
    type: "Has",
    subject: "Macroeconomics",
    time: "5h ago",
    online: false,
    image: "https://i.pravatar.cc/150?u=mike",
  },
];

const RECENT_CHATS = [
  {
    id: "101",
    name: "Jessica Doe",
    msg: "Hey, is the Chemistry book still...",
    time: "1d",
    read: false,
    image: "https://i.pravatar.cc/150?u=jessica",
  },
  {
    id: "102",
    name: "David Kim",
    msg: "Thanks for the swap!",
    time: "2d",
    read: true,
    image: "https://i.pravatar.cc/150?u=david",
  },
  {
    id: "103",
    name: "Emily Watson",
    msg: "Swapping: Art History 101",
    time: "4d",
    read: false,
    image: "https://i.pravatar.cc/150?u=emily",
  },
];

const ChatList = ({ navigation }) => {
  // Navigation function to open MessagesDetail
  const openChat = (user) => {
    navigation.navigate("MessagesDetail", {
      userName: user.name,
      userImg: user.image,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color="#94A3B8"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search matches or books"
          placeholderTextColor="#64748B"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* NEW MATCHES SECTION */}
        <Text style={styles.sectionTitle}>New Matches</Text>
        {NEW_MATCHES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.matchItem}
            onPress={() => openChat(item)}
          >
            <View>
              <Image source={{ uri: item.image }} style={styles.avatar} />
              {item.online && <View style={styles.onlineIndicator} />}
            </View>
            <View style={styles.infoContainer}>
              <View style={styles.nameRow}>
                <Text style={styles.nameText}>{item.name}</Text>
                <View style={styles.blueDot} />
              </View>
              <Text style={styles.subText}>
                <Text style={styles.blueLabel}>{item.type}: </Text>
                <Text style={styles.blueLabel}>{item.subject}</Text>
              </Text>
              <Text style={styles.timeText}>Matched {item.time}</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#475569"
            />
          </TouchableOpacity>
        ))}

        {/* MESSAGES SECTION */}
        <Text style={styles.sectionTitle}>Messages</Text>
        {RECENT_CHATS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.messageItem}
            onPress={() => openChat(item)}
          >
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <View style={styles.infoContainer}>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.msgPreview} numberOfLines={1}>
                {item.msg}
              </Text>
            </View>
            <View style={styles.msgMeta}>
              <Text style={styles.timeText}>{item.time}</Text>
              {item.read && (
                <MaterialCommunityIcons
                  name="check-all"
                  size={16}
                  color="#3B82F6"
                  style={{ marginTop: 4 }}
                />
              )}
            </View>
          </TouchableOpacity>
        ))}

        {/* Footer Text */}
        <Text style={styles.footerText}>Keep swiping to find more books!</Text>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons
          name="card-text-outline"
          size={28}
          color="#94A3B8"
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827", // Deep dark theme
    paddingLeft: 15,
    paddingRight: 15,
  },
  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#1F2937",
    borderRadius: 25,
    paddingHorizontal: 15,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 25,
    height: 50,
  },
  searchIcon: { marginRight: 10 },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 10,
  },
  matchItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  messageItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#3B82F6",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#111827",
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  nameText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  blueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#3B82F6",
    marginLeft: 8,
  },
  subText: { marginTop: 2 },
  blueLabel: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "500",
  },
  timeText: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 4,
  },
  msgPreview: {
    color: "#94A3B8",
    fontSize: 15,
    marginTop: 2,
  },
  msgMeta: {
    alignItems: "flex-end",
  },
  footerText: {
    textAlign: "center",
    color: "#475569",
    marginTop: 20,
    fontSize: 14,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: "#1F2937",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
  },
});

export default ChatList;
