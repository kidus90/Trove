import React, { useState, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import Coin from '../components/Coin';
import { useNavigation } from '@react-navigation/native';

const My_Books = () => {
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchText, setSearchText] = useState('');
  const [books, setBooks] = useState([]);   // all books from API
  const [filteredBooks, setFilteredBooks] = useState([]);
  const navigation = useNavigation();
  const searchRef = useRef(null);

  // Fetch books from Rails API
  useEffect(() => {
    fetch('http://localhost:3000/books')   // adjust URL if deployed
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setFilteredBooks(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Filter books by tab + search
  useEffect(() => {
    let sourceBooks = books.filter((book) => book.status === activeTab);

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
  }, [activeTab, searchText, books]);

  return (
    <SafeAreaView style={styles.container}>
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
        {filteredBooks.length > 0 ? (
          filteredBooks.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.cover || 'https://via.placeholder.com/90x130' }} style={styles.bookCover} />
              <View style={styles.cardDetails}>
                <Text style={styles.statusText}>{item.status}</Text>
                <Text style={styles.bookTitle}>{item.title}</Text>
                <Text style={styles.authorText}>{item.author}</Text>
                <Text style={styles.partnerText}>Owner: {item.owner?.username || 'Unknown'}</Text>
                <TouchableOpacity
                  style={styles.detailsButton}
                  onPress={() => navigation.navigate('Details', { book: item })}
                >
                  <Text style={styles.detailsButtonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <Text style={{ color: 'white', textAlign: 'center', marginTop: 20 }}>
            No books found
          </Text>
        )}
      </ScrollView>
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
    paddingVertical: 15,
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
