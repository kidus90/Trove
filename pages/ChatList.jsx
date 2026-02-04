import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- SAMPLE DATA ---
const NEW_MATCHES = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    type: 'Wants',
    subject: 'Intro to Biology',
    time: '2h ago',
    online: true,
    image: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '2',
    name: 'Mike Chen',
    type: 'Has',
    subject: 'Macroeconomics',
    time: '5h ago',
    online: false,
    image: 'https://i.pravatar.cc/150?u=mike',
  },
];

const RECENT_CHATS = [
  {
    id: '101',
    name: 'Jessica Doe',
    msg: 'Hey, is the Chemistry book still...',
    time: '1d',
    read: false,
    image: 'https://i.pravatar.cc/150?u=jessica',
  },
  {
    id: '102',
    name: 'David Kim',
    msg: 'Thanks for the swap!',
    time: '2d',
    read: true,
    image: 'https://i.pravatar.cc/150?u=david',
  },
  {
    id: '103',
    name: 'Emily Watson',
    msg: 'Swapping: Art History 101',
    time: '4d',
    read: false,
    image: 'https://i.pravatar.cc/150?u=emily',
  },
];

const ChatList = ({ navigation }) => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChats = async () => {
      const token = await AsyncStorage.getItem('userToken');
      const currentUserId = await AsyncStorage.getItem('userId');
      if (!token || !currentUserId) return;

      try {
        // Request chatlists related to the current user. Backend should filter by current user.
        const response = await fetch(`http://localhost:3000/chatlists?user_id=${currentUserId}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        const data = await response.json();

        // Normalize items to expected shape used by the UI
        const normalized = data.map((c) => ({
          swap_id: c.swap_agreement_id || c.swap_id || c.swapAgreementId,
          other_user: c.user1 && c.user1.id.toString() === currentUserId ? c.user2 : c.user1,
          last_message: c.last_message || c.lastMessage || null,
          unread_count: c.unread_count || 0,
        }));

        setChats(normalized);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchChats();
  }, []);

  // Navigation function to open MessagesDetail
  const openChat = (chat) => {
    const other = chat.other_user || {};
    navigation.navigate('MessagesDetail', {
      swapId: chat.swap_id,
      userName: other.name,
      userImg: other.profile_pic || `https://i.pravatar.cc/150?u=${(other.name || '').toLowerCase().replace(/\s+/g, '')}`,
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialCommunityIcons name="magnify" size={22} color="#94A3B8" style={styles.searchIcon} />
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
            <MaterialCommunityIcons name="chevron-right" size={24} color="#475569" />
          </TouchableOpacity>
        ))}

        {/* MESSAGES SECTION */}
        <Text style={styles.sectionTitle}>Messages</Text>
        {chats.map((item) => (
          <TouchableOpacity 
            key={item.swap_id}
            style={styles.messageItem} 
            onPress={() => openChat(item)}
          >
            <Image source={{ uri: item.other_user?.profile_pic || `https://i.pravatar.cc/150?u=${(item.other_user?.name || '').toLowerCase().replace(/\s+/g, '')}` }} style={styles.avatar} />
            <View style={styles.infoContainer}>
              <Text style={styles.nameText}>{item.other_user?.name || 'Unknown'}</Text>
              <Text style={styles.msgPreview} numberOfLines={1}>{item.last_message ? item.last_message.content : 'No messages yet'}</Text>
            </View>
            <View style={styles.msgMeta}>
              <Text style={styles.timeText}>{item.last_message ? new Date(item.last_message.created_at).toLocaleDateString() : ''}</Text>
              {item.unread_count > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{item.unread_count}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {/* Footer Text */}
        <Text style={styles.footerText}>Keep swiping to find more books!</Text>
        <View style={{ height: 100 }} /> 
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827', // Deep dark theme
    paddingHorizontal: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#1F2937',
    borderRadius: 25,
    paddingHorizontal: 15,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
    height: 50,
  },
  searchIcon: { marginRight: 10 },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 10,
  },
  matchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#111827',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  blueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    marginLeft: 8,
  },
  subText: { marginTop: 2 },
  blueLabel: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '500',
  },
  timeText: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
  },
  msgPreview: {
    color: '#94A3B8',
    fontSize: 15,
    marginTop: 2,
  },
  msgMeta: {
    alignItems: 'flex-end',
  },
  footerText: {
    textAlign: 'center',
    color: '#475569',
    marginTop: 20,
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#1F2937',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
  },
  unreadBadge: {
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  unreadText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default ChatList;