import React, { useState, useRef } from 'react';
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
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import Coin from '../components/Coin';

const Messages = ({ navigation, route }) => {
  const { userName, userImg } = route.params || { 
    userName: 'Sarah', 
    userImg: 'https://i.pravatar.cc/150?u=sarah' 
  };

  const [message, setMessage] = useState('');
  const scrollViewRef = useRef();

  const [chatMessages, setChatMessages] = useState([
    { id: 'msg1', type: 'system', text: 'You matched for "Dune" start a conversation.' },
    { id: 'msg2', sender: 'other', text: `Hey! Excited to swap "Dune". When are you free this week?` },
    { id: 'msg3', sender: 'me', text: 'Hi! I\'m free on Wednesday afternoon. Would that work for you?' },
  ]);

  const quickSuggestions = [
    { id: 'sugg1', text: 'Sounds good!' },
    { id: 'sugg2', text: 'Suggest another place' },
    { id: 'sugg3', text: 'Suggest another time' },
  ];

  const handleSendMessage = (textToSend) => {
    const text = textToSend || message;
    if (text.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        sender: 'me',
        text: text,
      };
      setChatMessages([...chatMessages, newMessage]);
      setMessage('');
      // Scroll to bottom after sending
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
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
        
        <Coin />
      </View>

      {/* CHAT AREA */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 80}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}
          keyboardShouldPersistTaps="handled"
          contentInsetAdjustmentBehavior="automatic"
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {chatMessages.map((msg) => (
            <View key={msg.id}>
              {msg.type === 'system' ? (
                <View style={styles.systemMessageWrapper}>
                  <Text style={styles.systemMessageText}>{msg.text}</Text>
                </View>
              ) : msg.sender === 'other' ? (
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

        {/* --- SUGGESTIONS --- */}
        <View style={styles.suggestionsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {quickSuggestions.map((sugg) => (
              <TouchableOpacity
                key={sugg.id}
                style={styles.suggestionButton}
                onPress={() => handleSendMessage(sugg.text)}
              >
                <Text style={styles.suggestionText}>{sugg.text}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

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
  
  coinText: { color: '#FFD700', marginLeft: 5, fontWeight: 'bold', fontSize: 14 },

  messagesContainer: { flex: 1, paddingHorizontal: 15, width: '100%' },
  
  systemMessageWrapper: {
    alignSelf: 'center',
    backgroundColor: '#374151',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    marginVertical: 15,
    maxWidth: '80%',
  },
  systemMessageText: { color: '#9CA3AF', fontSize: 12 },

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

  suggestionsContainer: {
    paddingVertical: 10,
    paddingLeft: 10,
    backgroundColor: '#111827',
  },
  suggestionButton: {
    backgroundColor: '#1F2937',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#374151',
  },
  suggestionText: { color: '#D1D5DB', fontSize: 13 },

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