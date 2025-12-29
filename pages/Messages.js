import React, { useState } from 'react';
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

// --- Mock Data ---
const currentUser = {
  id: 'me',
  profilePic: 'https://via.placeholder.com/40/61AFEF/FFFFFF?text=ME',
  coins: 2450,
};

const otherUser = {
  id: 'sarah',
  name: 'Sarah',
  status: 'Online',
  profilePic: 'https://i.imgur.com/k2G8E6R.png',
};

const chatMessages = [
  { id: 'msg1', type: 'system', text: 'You matched for "Dune" start a conversation.' },
  { id: 'msg2', senderId: otherUser.id, type: 'incoming', text: 'Hey! Excited to swap "Dune". When are you free this week?' },
  { id: 'msg3', senderId: currentUser.id, type: 'outgoing', text: 'Hi Sarah! I\'m free on Wednesday afternoon. Would that work for you?' },
  { id: 'msg4', senderId: otherUser.id, type: 'incoming', text: 'Yes, that\'s perfect! Let\'s meet at the university library cafe around 2 PM?' },
];

const quickSuggestions = [
  { id: 'sugg1', text: 'Sounds good!' },
  { id: 'sugg2', text: 'Suggest another place' },
  { id: 'sugg3', text: 'Suggest another time' },
];

// --- Main Chat Screen Component ---
const Messages = () => {
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => console.log('Go back')}>
            <Icon name="arrow-left" size={24} color="#C4C4C4" style={{ marginRight: 10 }} />
          </TouchableOpacity>
          <Image source={{ uri: otherUser.profilePic }} style={styles.headerProfilePic} />
          <View style={styles.headerUserInfo}>
            <Text style={styles.headerUserName}>{otherUser.name}</Text>
            <Text style={styles.headerUserStatus}>{otherUser.status}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.coinContainer}>
            <Icon name="currency-usd" size={18} color="#FFD700" />
            <Text style={styles.coinText}>{currentUser.coins.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      {/* Chat + Suggestions + Input */}
      <View style={styles.chatArea}>
        <ScrollView
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContentContainer}
          keyboardShouldPersistTaps="handled"
        >
          {chatMessages.map((msg) => (
            <View key={msg.id}>
              {msg.type === 'system' && (
                <View style={styles.systemMessageWrapper}>
                  <Text style={styles.systemMessageText}>{msg.text}</Text>
                </View>
              )}
              {msg.type === 'incoming' && (
                <View style={styles.incomingMessageWrapper}>
                  <Image source={{ uri: otherUser.profilePic }} style={styles.messageProfilePic} />
                  <View style={styles.incomingMessageBubble}>
                    <Text style={styles.messageText}>{msg.text}</Text>
                  </View>
                </View>
              )}
              {msg.type === 'outgoing' && (
                <View style={styles.outgoingMessageWrapper}>
                  <View style={styles.outgoingMessageBubble}>
                    <Text style={styles.messageText}>{msg.text}</Text>
                  </View>
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Suggestions + Input grouped */}
        <View>
          <View style={styles.suggestionsContainer}>
            {quickSuggestions.map((sugg) => (
              <TouchableOpacity
                key={sugg.id}
                style={styles.suggestionButton}
                onPress={() => console.log('Suggestion tapped:', sugg.text)}
              >
                <Text style={styles.suggestionText}>{sugg.text}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={0}
          >
            <View style={styles.inputBar}>
              <TouchableOpacity onPress={() => console.log('Add attachment')}>
                <Icon name="plus-circle-outline" size={26} color="#C4C4C4" />
              </TouchableOpacity>
              <TextInput
                style={styles.textInput}
                placeholder="Type a message..."
                placeholderTextColor="#888"
                value={message}
                onChangeText={setMessage}
                multiline={true}
              />
              <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                <Icon name="send" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </View>
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C',
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#1F2937',
    borderBottomWidth: 0.5,
    borderBottomColor: '#333A4C',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerProfilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderColor: '#C4C4C4',
    borderWidth: 1,
    marginRight: 10,
  },
  headerUserInfo: { marginLeft: 5 },
  headerUserName: { fontSize: 18, fontWeight: 'bold', color: '#E0E0E0' },
  headerUserStatus: { fontSize: 13, color: '#4CAF50' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  coinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333A4C',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  coinText: { color: '#FFD700', fontSize: 16, fontWeight: '600', marginLeft: 5 },

  // Layout for content area
  chatArea: {
    flex: 1,
    justifyContent: 'space-between', // pushes suggestions+input to bottom
  },

  // Messages
  messagesContainer: { flex: 1, paddingHorizontal: 10, paddingVertical: 10 },
  messagesContentContainer: { justifyContent: 'flex-end', flexGrow: 1 },
  messageProfilePic: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
    borderColor: '#C4C4C4',
    borderWidth: 0.5,
  },
  systemMessageWrapper: {
    alignSelf: 'center',
    backgroundColor: '#3F4B66',
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginVertical: 10,
    maxWidth: '80%',
  },
  systemMessageText: { color: '#D0D0D0', fontSize: 14, textAlign: 'center' },
  incomingMessageWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 5,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  incomingMessageBubble: {
    backgroundColor: '#333A4C',
    borderRadius: 15,
    borderTopLeftRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  outgoingMessageWrapper: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    marginVertical: 5,
    maxWidth: '80%',
  },
  outgoingMessageBubble: {
    backgroundColor: '#61AFEF',
    borderRadius: 15,
    borderTopRightRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  messageText: { color: 'white', fontSize: 15 },

  // Suggestions (no bottom margin to avoid gap)
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    paddingBottom: 0, // keep tight to input bar
  },
  suggestionButton: {
    backgroundColor: '#333A4C',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginLeft: 8,
    marginTop: 8,
  },
  suggestionText: { color: '#D0D0D0', fontSize: 14 },

  // Input Bar (flush against bottom)
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    paddingHorizontal: 15,
    paddingVertical: 8, // slightly reduced to sit tighter
    borderTopWidth: 0.5,
    borderTopColor: '#333A4C',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#333A4C',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    marginHorizontal: 10,
    color: 'white',
    fontSize: 16,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#61AFEF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Messages;
