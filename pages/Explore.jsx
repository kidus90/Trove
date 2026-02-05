import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Coin from '../components/Coin.jsx';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { apiFetch, ENDPOINTS } from '../api/app';

// --- Theme Colors ---
const colors = {
  bg: '#0B1220',
  textPrimary: '#E6EEF8',
  textSecondary: '#9AA4B2',
  accent: '#60A5FA',
  chip: '#0F1724',
  card: '#0F1724',
};

// --- Mock Data ---
const mockBooks = [
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig', distance: '1.2 miles away', desc: 'Between life and death there is a library, and within that library, the shelves go on forever.' },
  { id: 2, title: 'Project Hail Mary', author: 'Andy Weir', distance: '2.5 miles away', desc: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.' },
  { id: 3, title: 'Dune', author: 'Frank Herbert', distance: '0.8 miles away', desc: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family.' },
  { id: 4, title: 'Klara and the Sun', author: 'Kazuo Ishiguro', distance: '3.1 miles away', desc: 'A magnificent new novel from the Nobel laureate Kazuo Ishiguro—offering an exciting new look at our changing world through the eyes of an unforgettable narrator.' },
];

// --- Main Component ---
export default function ExploreApp({ route }) {
  const [books, setBooks] = useState(mockBooks); // visible (filtered) books
  const [allBooks, setAllBooks] = useState([]); // full books list from server
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('explore'); // 'explore' or 'details'
  const [selectedBook, setSelectedBook] = useState(null);
  const [activeFilter, setActiveFilter] = useState('For You');
  const [activeGenre, setActiveGenre] = useState('All');
  const searchRef = useRef(null);

  // Fetch full list once and filter locally
  const fetchBooks = React.useCallback(async () => {
    try {
      const response = await apiFetch(ENDPOINTS.books);
      const data = await response.json();
      if (response.ok) {
        const mappedBooks = data.map(book => ({
          id: book.id,
          title: book.title,
          author: book.author,
          distance: 'Nearby',
          desc: book.description || book.summary || 'No description',
          genre: book.genre || book.category || 'Unknown',
        }));
        setAllBooks(mappedBooks);
        setBooks(mappedBooks);
      }
    } catch (error) {
      console.error('Failed to fetch books:', error);
    }
  }, []);

  useEffect(() => {
    fetchBooks();

    if (route && route.params && route.params.focusSearch) {
      const t = setTimeout(() => searchRef.current && searchRef.current.focus && searchRef.current.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [route && route.params && route.params.focusSearch, fetchBooks]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchBooks();
    } finally {
      setRefreshing(false);
    }
  }, [fetchBooks]);

  // Debounced client-side filtering (supports genre + search text)
  React.useEffect(() => {
    const handler = setTimeout(() => {
      const q = (query || '').trim().toLowerCase();
      const genre = (activeGenre || 'All').toLowerCase();

      let filtered = allBooks.slice();
      if (genre && genre !== 'all') {
        filtered = filtered.filter(b => (b.genre || '').toLowerCase() === genre);
      }
      if (q) {
        filtered = filtered.filter(b => (b.title || '').toLowerCase().includes(q) || (b.author || '').toLowerCase().includes(q));
      }
      setBooks(filtered);
    }, 300);
    return () => clearTimeout(handler);
  }, [query, allBooks, activeGenre]);

  // Navigate to Details
  const openBook = (book) => {
    setSelectedBook(book);
    setCurrentScreen('details');
  };

  // Navigate back
  const goBack = () => {
    setCurrentScreen('explore');
    setSelectedBook(null);
  };

  if (currentScreen === 'details' && selectedBook) {
    return <DetailsScreen book={selectedBook} onBack={goBack} />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name="book-open-variant" size={24} color={colors.accent} style={{ marginRight: 10 }} />
            <Text style={styles.headerTitle}>Discover</Text>
          </View>
          <Coin />
        </View>

        {/* Search bar */}
        <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
          <View style={styles.searchContainer}>
            <Icon name="magnify" size={20} color={colors.textSecondary} />
            <TextInput
              ref={searchRef}
                placeholder="Search books..."
              placeholderTextColor={colors.textSecondary}
                  style={styles.searchInput}
                  value={query}
                  onChangeText={setQuery}
                  onSubmitEditing={() => fetchBooks(query)}
            />
              {query.length > 0 ? (
                <TouchableOpacity onPress={() => setQuery('') }>
                  <Icon name="close-circle" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => alert('Filter Open')}>
                  <Icon name="filter-variant" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
          </View>
        </View>

        {/* Browse by Genre */}
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Text style={styles.sectionTitle}>Browse by Genre</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
            {['All','Sci-Fi', 'Mystery', 'Biography', 'Fantasy', 'Romance', 'Fiction', 'Non-Fiction'].map((genre) => (
              <GenreChip 
                key={genre} 
                label={genre} 
                selected={activeGenre === genre} 
                onPress={() => setActiveGenre(genre)}
              />
            ))}
          </View>
        </View>

        {/* Recommended List */}
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Text style={styles.sectionTitle}>Recommended</Text>
          <View style={styles.bookGrid}>
            {books.map((book) => (
              <BookGridCard key={book.id} book={book} onPress={() => openBook(book)} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- Details Screen Component ---
function DetailsScreen({ book, onBack }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <View style={{ padding: 20 }}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.detailImagePlaceholder} />
        
        <Text style={styles.detailTitle}>{book.title}</Text>
        <Text style={styles.detailAuthor}>{book.author}</Text>
        
        <View style={styles.distanceTag}>
          <Icon name="map-marker-outline" size={14} color={colors.accent} />
          <Text style={{ color: colors.accent, marginLeft: 4 }}>{book.distance}</Text>
        </View>

        <Text style={styles.detailDesc}>{book.desc}</Text>

        <TouchableOpacity style={styles.mainButton} onPress={() => alert('Book Requested!')}>
          <Text style={styles.mainButtonText}>Request to Borrow</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Chip({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

function GenreChip({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.genreChip, selected && { backgroundColor: colors.accent }]}
    >
      <Text style={[styles.genreText, selected && { color: '#FFF' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function BookGridCard({ book, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.bookCardWrapper} onPress={onPress}>
      <View style={styles.bookCard}>
        <View style={styles.bookThumbnail} />
        <View style={{ padding: 10 }}>
          <Text style={styles.cardTitle} numberOfLines={1}>{book.title}</Text>
          <Text style={styles.cardAuthor} numberOfLines={1}>{book.author}</Text>
          <Text style={styles.cardDistance}>{book.distance}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 15, paddingHorizontal: 15, paddingVertical: 12 },
  searchInput: { flex: 1, marginLeft: 10, color: colors.textPrimary, fontSize: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10, backgroundColor: '#0F172A' },
  chipSelected: { borderColor: colors.accent, borderWidth: 1 },
  chipText: { color: colors.textSecondary, fontWeight: '600' },
  chipTextSelected: { color: colors.accent },
  genreChip: { backgroundColor: colors.chip, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 12, marginRight: 8, marginBottom: 8 },
  genreText: { color: colors.textSecondary, fontWeight: '700' },
  bookGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 15 },
  bookCardWrapper: { width: '48%', marginBottom: 15 },
  bookCard: { backgroundColor: colors.card, borderRadius: 15, overflow: 'hidden', elevation: 5 },
  bookThumbnail: { height: 160, backgroundColor: '#1E293B' },
  cardTitle: { color: colors.textPrimary, fontWeight: '700', fontSize: 14, marginTop: 5 },
  cardAuthor: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
  cardDistance: { color: colors.accent, fontSize: 10, marginTop: 4, fontWeight: '600' },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1E293B', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  detailImagePlaceholder: { width: '100%', height: 300, backgroundColor: '#1E293B', borderRadius: 20, marginBottom: 20 },
  detailTitle: { fontSize: 26, fontWeight: '800', color: colors.textPrimary },
  detailAuthor: { fontSize: 18, color: colors.textSecondary, marginTop: 5 },
  distanceTag: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  detailDesc: { color: colors.textSecondary, marginTop: 20, lineHeight: 24, fontSize: 15 },
  mainButton: { backgroundColor: colors.accent, padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 30 },
  mainButtonText: { color: '#FFF', fontWeight: '800', fontSize: 16 },
});