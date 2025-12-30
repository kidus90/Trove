import React from 'react';
import Coin from '../components/Coin';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

const colors = {
  bg: '#0B1220',
  textPrimary: '#E6EEF8',
  textSecondary: '#9AA4B2',
  accent: '#60A5FA',
  accentDark: '#1E3A8A',
  chip: '#0F1724',
  card: '#0F1724',
  shadow: 'rgba(2,6,23,0.6)',
};

const books = [
  { title: 'The Midnight Library', author: 'Matt Haig', distance: '1.2 miles away' },
  { title: 'Project Hail Mary', author: 'Andy Weir', distance: '2.5 miles away' },
  { title: 'Dune', author: 'Frank Herbert', distance: '0.8 miles away' },
  { title: 'Klara and the Sun', author: 'Kazuo Ishiguro', distance: '3.1 miles away' },
];

function Explore() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="book-outline" size={22} color={colors.textSecondary} style={{ marginRight: 10 }} />
              <Text style={{ fontSize: 20, fontWeight: '700', color: colors.textPrimary }}>
                Discover
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Coin />
            </View>
          </View>
        </View>

        {/* Search bar */}
        <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#0E1720',
              borderRadius: 999,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
          >
            <Icon name="magnify" size={18} color={colors.textSecondary} />
            <TextInput
              placeholder="Search"
              placeholderTextColor={colors.textSecondary}
              style={{
                marginLeft: 10,
                flex: 1,
                color: colors.textPrimary,
                fontSize: 14,
              }}
            />
            <Icon name="filter-variant" size={18} color={colors.textSecondary} />
          </View>
        </View>

        {/* Filters */}
        <View style={{ paddingHorizontal: 20, marginTop: 16, flexDirection: 'row' }}>
          <Chip label="For You" selected />
          <Chip label="Trending" />
          <Chip label="Near You" />
        </View>

        {/* Browse by Genre */}
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textPrimary }}>
            Browse by Genre
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
            <GenreChip label="Sci-Fi" selected />
            <GenreChip label="Mystery" />
            <GenreChip label="Biography" />
            <GenreChip label="Fantasy" />
          </View>
        </View>

        {/* Recommended */}
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textPrimary }}>
            Recommended
          </Text>

          <View
            style={{
              marginTop: 12,
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {books.map((b, idx) => (
              <BookGridCard key={`${b.title}-${idx}`} {...b} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* Components */

function Chip({ label, selected = false }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{
        backgroundColor: selected ? '#111827' : '#0E1720',
        borderColor: selected ? colors.accent : 'transparent',
        borderWidth: selected ? 1 : 0,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        marginRight: 8,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: '600',
          color: selected ? colors.accent : colors.textSecondary,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function GenreChip({ label, selected = false }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{
        backgroundColor: selected ? colors.accent : colors.chip,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 999,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text
        style={{
          fontSize: 14,
          fontWeight: '700',
          color: selected ? '#FFF' : colors.textSecondary,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function BookGridCard({ title, author, distance }) {
  return (
    <TouchableOpacity activeOpacity={0.95} style={{ width: '48%', marginBottom: 12 }}>
      <View
        style={{
          backgroundColor: colors.card,
          borderRadius: 12,
          height: 275,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* thumbnail area */}
        <View style={{ flex: 1, backgroundColor: '#07111A' }} />

        {/* bottom text area */}
        <View style={{ padding: 10, borderTopWidth: 0, backgroundColor: 'transparent' }}>
          <Text
            style={{ color: colors.textPrimary, fontWeight: '700', fontSize: 14 }}
            numberOfLines={1}
          >
            {title}
          </Text>
          <Text
            style={{ color: colors.textSecondary, fontSize: 12, marginTop: 4 }}
            numberOfLines={1}
          >
            {author}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12, marginTop: 2 }}>
            {distance}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default Explore;