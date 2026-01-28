import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Coin from '../components/Coin';
import { useNavigation } from '@react-navigation/native';

const pendingBooks = [
  {
    id: '1',
    title: 'Memory',
    author: 'Angelina Anudo',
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
    cover: 'https://images-na.ssl-images-amazon.com/images/I/818PnYus11L._AC_UL600_SR600,600_.jpg',
  },
];

const inProgressBooks = [
  {
    id: '3',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    status: 'Reading in Progress',
    partner: '@nightowlreader',
    cover: 'https://images-na.ssl-images-amazon.com/images/I/81vpsIs58WL.jpg',
  },
  {
    id: '4',
    title: 'Educated',
    author: 'Tara Westover',
    status: 'Currently Reading',
    partner: '@lifelonglearner',
    cover: 'https://images-na.ssl-images-amazon.com/images/I/91uwocAMtSL.jpg',
  },
];

const completedBooks = [
  {
    id: '5',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    status: 'Completed',
    partner: '@dreamchaser',
    cover: 'https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg',
  },
  {
    id: '6',
    title: 'Becoming',
    author: 'Michelle Obama',
    status: 'Finished',
    partner: '@inspiredreader',
    cover: 'https://images-na.ssl-images-amazon.com/images/I/81h2gWPTYJL.jpg',
  },
];

const My_Books = () => {
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchText, setSearchText] = useState('');
  const [filteredBooks, setFilteredBooks] = useState(pendingBooks);
  const navigation = useNavigation();
  const searchRef = useRef(null);

  useEffect(() => {
    let sourceBooks = [];
    if (activeTab === 'Pending') {
      sourceBooks = pendingBooks;
    } else if (activeTab === 'In Progress') {
      sourceBooks = inProgressBooks;
    } else if (activeTab === 'Completed') {
      sourceBooks = completedBooks;
    }

    if (searchText.trim() !== '') {
      const results = sourceBooks.filter(
        (book) =>
          book.title.toLowerCase().includes(searchText.toLowerCase()) ||
          book.author.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredBooks(results);
    } else {
      setFilteredBooks(sourceBooks);
    }
  }, [activeTab, searchText]);

  const handleFindBook = () => {
    if (searchText.trim() === '') {
      alert('Please enter a search term');
      return;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 40 }} />
        <Text style={styles.headerTitle}>My Books</Text>
        <Coin />
      </View>

      {/* Search Bar */}
      <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
        <View style={styles.searchContainer}>
          <Icon name="magnify" size={20} color="#94A3B8" />
          <TextInput
            ref={searchRef}
            placeholder="Search books..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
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
          ))
        ) : (
          <Text style={{ color: 'white', textAlign: 'center', marginTop: 20 }}>
            No books found
          </Text>
        )}
      </ScrollView>

      {/* Floating Action Button (FAB) */}
      {/* <TouchableOpacity style={styles.fab} onPress={handleFindBook}>
        <Icon name="magnify" size={24} color="white" />
        <Text style={styles.fabText}>Find a book</Text>
      </TouchableOpacity> */}
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    color: 'white',
    marginLeft: 10,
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
    backgroundColor: '#1E293B',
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
