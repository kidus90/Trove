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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

const My_Books = () => {
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchText, setSearchText] = useState('');
  const [books, setBooks] = useState([]);   // all swaps mapped to "my books"
  const [filteredBooks, setFilteredBooks] = useState([]);
  const navigation = useNavigation();
  const route = useRoute();
  const searchRef = useRef(null);

  // Fetch swap agreements for the current user and map them into "my books"
  useEffect(() => {
    const fetchSwaps = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) return;

        // Get current user and their swap agreements
        const [meRes, swapsRes] = await Promise.all([
          apiFetch(ENDPOINTS.me, {
            headers: { 'Authorization': `Bearer ${token}` },
          }),
          apiFetch(ENDPOINTS.mySwaps, {
            headers: { 'Authorization': `Bearer ${token}` },
          }),
        ]);

        const meData = await meRes.json();
        if (!meRes.ok) throw new Error('Failed to load user');

        const swapsData = await swapsRes.json();
        if (!swapsRes.ok) throw new Error('Failed to load swaps');

        // Map swap agreements into a "my books" style list with both books
        const mapped = swapsData.map((swap) => {
          // Determine ownership by checking each book's owner_id
          const book1OwnerId = swap.book1?.owner_id ?? swap.book1?.ownerId ?? null;
          const book2OwnerId = swap.book2?.owner_id ?? swap.book2?.ownerId ?? null;

          let myBook, otherBook, otherUser;
          if (String(book1OwnerId) === String(meData.id)) {
            myBook = swap.book1;
            otherBook = swap.book2;
            otherUser = swap.user2;
          } else if (String(book2OwnerId) === String(meData.id)) {
            myBook = swap.book2;
            otherBook = swap.book1;
            otherUser = swap.user1;
          } else {
            // Fallback to previous logic if owner_id not present
            const swapUser1Id = swap.user1?.id ?? swap.user1;
            const isUser1 = String(swapUser1Id) === String(meData.id);
            myBook = isUser1 ? swap.book1 : swap.book2;
            otherBook = isUser1 ? swap.book2 : swap.book1;
            otherUser = isUser1 ? swap.user2 : swap.user1;
          }

          let statusLabel = 'Pending';
          if (swap.status === 'active') statusLabel = 'In Progress';
          if (swap.status === 'closed') statusLabel = 'Completed';

          return {
            id: swap.id,
            // Use other user's book for filtering and display
            title: otherBook.title,
            author: otherBook.author,
            status: statusLabel,
            owner: { username: otherUser?.name || otherUser?.username },
            cover: otherBook.image_url,
            myBookTitle: myBook.title,
            myBookAuthor: myBook.author,
            otherBookTitle: otherBook.title,
            otherBookAuthor: otherBook.author,
            otherUserName: otherUser.name,
            myBookImage: myBook.image_url,
            // Other book object for Details page (BookDetail will fetch full details by ID)
            otherBookData: {
              id: otherBook.id,
              title: otherBook.title,
              author: otherBook.author,
              owner: { username: otherUser.name },
              status: statusLabel,
              cover: otherBook.image_url,
              genre: otherBook.genre,
              condition: otherBook.condition,
              year: otherBook.year,
              price: otherBook.price,
              description: otherBook.description || 'No description available.',
            },
            swapAgreement: swap,
          };
        });

        setBooks(mapped);
        setFilteredBooks(mapped);
      } catch (err) {
        console.error(err);
      }
    };

    fetchSwaps();
  }, []);

  // Process incoming completed swap from other screens
  useEffect(() => {
    const params = route.params || {};
    const completedSwap = params.completedSwap;
    if (completedSwap) {
      setBooks((prev) => {
        const exists = prev.find((b) => b.id === completedSwap.id);
        if (exists) {
          return prev.map((b) => (b.id === completedSwap.id ? { ...b, status: 'Completed', swapAgreement: completedSwap } : b));
        }

        const myBook = completedSwap.book1 || {};
        const otherBook = completedSwap.book2 || {};
        const otherUser = completedSwap.user2 || {};
        const mapped = {
          id: completedSwap.id,
          title: otherBook.title || 'Book',
          author: otherBook.author || '',
          status: 'Completed',
          owner: { username: otherUser.name },
          cover: otherBook.image_url,
          myBookTitle: myBook.title,
          myBookAuthor: myBook.author,
          otherBookTitle: otherBook.title,
          otherBookAuthor: otherBook.author,
          otherUserName: otherUser.name,
          myBookImage: myBook.image_url,
          otherBookData: {
            id: otherBook.id,
            title: otherBook.title,
            author: otherBook.author,
            owner: { username: otherUser.name },
            status: 'Completed',
            cover: otherBook.image_url,
          },
          swapAgreement: completedSwap,
        };
        return [mapped, ...prev];
      });

      // Switch user to Completed tab so they immediately see the result
      setActiveTab('Completed');

      // Clear params so it doesn't re-run
      navigation.setParams({ completedSwap: null });
    }
  }, [route.params]);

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
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')} style={{ marginLeft: 8 }}>
              <Icon name="close-circle" size={20} color="#94A3B8" />
            </TouchableOpacity>
          )}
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
              <Image source={{ uri: item.cover }} style={styles.bookCover} />
              <View style={styles.cardDetails}>
                <Text style={styles.statusText}>{item.status}</Text>
                <Text style={styles.sectionLabel}>Swapping For</Text>
                <Text style={styles.bookTitle}>{item.otherBookTitle}</Text>
                <Text style={styles.authorText}>{item.otherBookAuthor}</Text>
                <Text style={styles.partnerText}>
                  Owner: {item.otherUserName || item.owner?.username || 'Unknown'}
                </Text>

                <Text style={[styles.sectionLabel, { marginTop: 8 }]}>Your Book</Text>
                <Text style={styles.partnerText}>
                  {item.myBookTitle} by {item.myBookAuthor}
                </Text>
                {item.status !== 'Completed' && (
                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() => navigation.navigate('Details', { book: item.otherBookData, myBookImage: item.myBookImage, swapAgreement: item.swapAgreement })}
                  >
                    <Text style={styles.detailsButtonText}>View Details</Text>
                  </TouchableOpacity>
                )}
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
  sectionLabel: {
    color: '#9CA3AF',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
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
    boxShadow: '0 4px 5px rgba(0, 0, 0, 0.3)',
  },
  fabText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
});

export default My_Books;
