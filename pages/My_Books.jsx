import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Coin from '../components/Coin';
import { useNavigation } from '@react-navigation/native';

const pendingBooks = [
  {
    id: '1',
    title: 'Memory',
    author: 'Angelina anudo',
    status: 'Awaiting Confirmation',
    partner: '@booklover88',
    genre: 'Fiction',
    published : '2020',
    cover: 'https://d1csarkz8obe9u.cloudfront.net/posterpreviews/contemporary-fiction-night-time-book-cover-design-template-1be47835c3058eb42211574e0c4ed8bf_screen.jpg?ts=1734004864',
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    status: 'Awaiting Approval',
    published : '2018',
    genre: 'Self-help',
    partner: '@jenreads',
    cover: 'https://images-na.ssl-images-amazon.com/images/I/818PnYus11L._AC_UL600_SR600,600_.jpg' ,
  },
];

const My_Books = () => {
  const [activeTab, setActiveTab] = useState('Pending');
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 40 }} /> {/* Spacer to center title */}
        <Text style={styles.headerTitle}>My Books</Text>
        <Coin />
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        {['Pending', 'In Progress', 'Completed'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            onPress={() => setActiveTab(tab)}
            style={styles.tabButton}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
            {activeTab === tab && <View style={styles.activeTabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Book List */}
      <ScrollView contentContainerStyle={styles.listContent}>
        {pendingBooks.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.cover }} style={styles.bookCover} />
            <View style={styles.cardDetails}>
              <Text style={styles.statusText}>{item.status}</Text>
              <Text style={styles.bookTitle}>{item.title}</Text>
              <Text style={styles.authorText}>{item.author}</Text>
              <Text style={styles.partnerText}>With {item.partner}</Text>
                            
              <TouchableOpacity style={styles.detailsButton} onPress={() => navigation.navigate('Details', { book: item })}>
                <Text style={styles.detailsButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity style={styles.fab}>
        <Icon name="magnify" size={24} color="white" />
        <Text style={styles.fabText}>Find a book</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Very dark blue/black background
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  coinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  coinText: {
    color: '#61AFEF',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#334155',
  },
  tabButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabText: {
    color: '#94A3B8',
    fontSize: 15,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#61AFEF',
  },
  activeTabUnderline: {
    height: 2,
    backgroundColor: '#61AFEF',
    width: '100%',
    marginTop: 8,
    position: 'absolute',
    bottom: 0,
  },
  listContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#1E293B', // Dark card color
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    marginBottom: 20,
  },
  bookCover: {
    width: 90,
    height: 130,
    borderRadius: 8,
    backgroundColor: '#334155',
  },
  cardDetails: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  statusText: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 4,
  },
  bookTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  authorText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  partnerText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 10,
  },
  detailsButton: {
    backgroundColor: '#334155',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  detailsButtonText: {
    color: '#61AFEF',
    fontWeight: '600',
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  fabText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
});

export default My_Books;

