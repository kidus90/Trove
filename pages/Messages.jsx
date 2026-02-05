import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

const Messages = ({ navigation, route }) => {
  const { swapId, userName, userImg } = route.params || {};
  const [message, setMessage] = useState('');
  const scrollViewRef = useRef();
  const [chatMessages, setChatMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (swapId) {
        fetchMessages();
      }
    }, [swapId])
  );

  const fetchMessages = async () => {
    const token = await AsyncStorage.getItem('userToken');
    const currentUserId = await AsyncStorage.getItem('userId');
    if (!token || !currentUserId) return;

    try {
      const response = await apiFetch(ENDPOINTS.messagesBySwapId(swapId), {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      const formattedMessages = data.map(msg => ({
        id: msg.id,
        sender: msg.sender.id.toString() === currentUserId ? 'me' : 'other',
        text: msg.content,
        created_at: msg.created_at,
      })).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      setChatMessages(formattedMessages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchMessages();
    } finally {
      setRefreshing(false);
    }
  }, [swapId]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || message;
    if (!text.trim()) return;

    const token = await AsyncStorage.getItem('userToken');
    if (!token) return;

    try {
      const response = await apiFetch(ENDPOINTS.messages, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ swap_id: swapId, content: text }),
      });
      if (response.ok) {
        const newMsg = await response.json();
        const formattedMsg = {
          id: newMsg.id,
          sender: 'me',
          text: newMsg.content,
          created_at: newMsg.created_at,
        };
        setChatMessages([...chatMessages, formattedMsg]);
        setMessage('');
        setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* --- HEADER --- */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={26} color="#C4C4C4" style={{ marginRight: 10 }} />
          </TouchableOpacity>
          <Image source={{ uri: userImg }} style={styles.headerProfilePic} />
          <View style={styles.headerUserInfo}>
            <Text style={styles.headerUserName}>{userName}</Text>
            <Text style={styles.headerUserStatus}>Online</Text>
          </View>
        </View>
        
      </View>

      {/* CHAT AREA */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={{ paddingBottom: 20 }}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        >
          {chatMessages.map((msg) => (
            <View key={msg.id}>
              {msg.sender === 'other' ? (
                <View style={styles.incomingMessageWrapper}>
                  <Image source={{ uri: userImg }} style={styles.messageProfilePic} />
                  <View style={styles.incomingMessageBubble}>
                    <Text style={styles.messageText}>{msg.text}</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.outgoingMessageWrapper}>
                  <View style={styles.outgoingMessageBubble}>
                    <Text style={styles.messageText}>{msg.text}</Text>
                  </View>
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* --- INPUT BAR --- */}
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="plus-circle-outline" size={28} color="#94A3B8" />
          </TouchableOpacity>
          
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="#64748B"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity 
            style={[styles.sendButton, !message.trim() && { opacity: 0.6 }]} 
            onPress={() => handleSendMessage()}
            disabled={!message.trim()}
          >
            <Icon name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827', // Matching your ChatList background
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#1F2937',
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerProfilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#374151',
  },
  headerUserInfo: { justifyContent: 'center' },
  headerUserName: { fontSize: 16, fontWeight: '700', color: '#F3F4F6' },
  headerUserStatus: { fontSize: 12, color: '#22C55E', fontWeight: '500' },

  messagesContainer: { flex: 1, paddingHorizontal: 15, width: '100%' },

  incomingMessageWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 4,
    maxWidth: '80%',
  },
  messageProfilePic: { width: 28, height: 28, borderRadius: 14, marginRight: 8 },
  incomingMessageBubble: {
    backgroundColor: '#1F2937',
    padding: 12,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    maxWidth: '90%',
  },
  outgoingMessageWrapper: {
    alignSelf: 'flex-end',
    marginVertical: 4,
    maxWidth: '80%',
  },
  outgoingMessageBubble: {
    backgroundColor: '#3B82F6', // Vibrant blue
    padding: 12,
    borderRadius: 18,
    borderBottomRightRadius: 4,
  },
  messageText: { color: '#FFFFFF', fontSize: 15, lineHeight: 20 },

  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#1F2937',
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  iconButton: { padding: 4 },
  textInput: {
    flex: 1,
    backgroundColor: '#111827',
    color: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
    marginHorizontal: 10,
    fontSize: 15,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#3B82F6',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Messages;