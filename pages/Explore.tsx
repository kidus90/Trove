import React from 'react';
import Coin from '../components/Coin';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
const colors = {
  bg: '#FFFFFF',
  textPrimary: '#ffffffff',   
  textSecondary: '#475569', 
  accent: '#2563EB',
  accentLight: '#EFF6FF',   
  border: '#E5E7EB',
  chip: '#F3F4F6',          
  navIcon: '#64748B',       
  shadow: 'rgba(15, 23, 42, 0.06)',
};

const books = [
  { title: 'The Midnight Library', author: 'Matt Haig', distance: '1.2 miles away' },
  { title: 'Project Hail Mary', author: 'Andy Weir', distance: '2.5 miles away' },
  { title: 'Dune', author: 'Frank Herbert', distance: '0.8 miles away' },
  { title: 'Klara and the Sun', author: 'Kazuo Ishiguro', distance: '3.1 miles away' },
];

function Explore() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#101622" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100}} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 28, fontWeight: '700', color: colors.textPrimary }}>Explore Page</Text>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colors.accentLight,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 12,
            }}>
              
              <Coin />
            </View>
          </View>
        </View>

        {/* Search bar */}
        <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 10,
            backgroundColor: '#FFFFFF',
            shadowColor: colors.shadow,
            shadowOpacity: 1,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 4 },
            elevation: 2,
          }}>
            <SearchIcon size={20} color={colors.textSecondary} />
            <TextInput
              placeholder="Search books or authors"
              placeholderTextColor={colors.textSecondary}
              style={{ marginLeft: 8, flex: 1, color: colors.textPrimary, fontSize: 14 }}
            />
            <FilterIcon size={20} color={colors.textSecondary} />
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
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.textPrimary }}>Browse by Genre</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
            <GenreChip label="Sci-Fi" selected />
            <GenreChip label="Mystery" />
            <GenreChip label="Biography" />
            <GenreChip label="Fantasy" />
          </View>
        </View>

        {/* Recommended */}
        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.textPrimary }}>Recommended</Text>
          <View style={{ marginTop: 12 }}>
            {books.map((b, idx) => (
              <BookCard key={`${b.title}-${idx}`} {...b} />
            ))}
          </View>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}

/* Components */

function Chip({ label, selected = false }: { label: string; selected?: boolean }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{
        backgroundColor: selected ? colors.accentLight : colors.chip,
        borderColor: selected ? colors.accent : 'transparent',
        borderWidth: selected ? 1 : 0,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        marginRight: 8,
      }}
    >
      <Text style={{
        fontSize: 13,
        fontWeight: '600',
        color: selected ? colors.accent : colors.textSecondary,
      }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function GenreChip({ label, selected = false }: { label: string; selected?: boolean }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{
        backgroundColor: selected ? colors.accentLight : colors.chip,
        borderColor: selected ? colors.accent : 'transparent',
        borderWidth: selected ? 1 : 0,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 10,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{
        fontSize: 14,
        fontWeight: '600',
        color: selected ? colors.accent : colors.textSecondary,
      }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function BookCard({ title, author, distance }: { title: string; author: string; distance: string }) {
  return (
    <TouchableOpacity activeOpacity={0.9}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 14,
        padding: 12,
        marginBottom: 10,
        shadowColor: colors.shadow,
        shadowOpacity: 1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
      }}>
        {/* Cover placeholder */}
        <View style={{
          width: 48,
          height: 64,
          borderRadius: 6,
          backgroundColor: '#F8FAFC',
          borderWidth: 1,
          borderColor: colors.border,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
          <BookIcon size={22} color={colors.textSecondary} />
        </View>

        {/* Text */}
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textPrimary }} numberOfLines={1}>{title}</Text>
          <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 2 }} numberOfLines={1}>{author}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
            <LocationIcon size={14} color={colors.accent} />
            <Text style={{ fontSize: 12, color: colors.textSecondary, marginLeft: 6 }}>{distance}</Text>
          </View>
        </View>

        {/* Arrow */}
        <View style={{ marginLeft: 8 }}>
          <ChevronRightIcon size={18} color={colors.border} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

/* Inline Icons*/


function SearchIcon({ size = 20, color = '#000' }) {
  return (
    <View style={{ width: size, height: size }}>
      <Text style={{ color, fontSize: size }}>🔍</Text>
    </View>
  );
}

function FilterIcon({ size = 20, color = '#000' }) {
  return (
    <View style={{ width: size, height: size }}>
      <Text style={{ color, fontSize: size }}>⛛</Text>
    </View>
  );
}

function BookIcon({ size = 20, color = '#000' }) {
  return (
    <View style={{ width: size, height: size }}>
      <Text style={{ color, fontSize: size }}>📘</Text>
    </View>
  );
}

function LocationIcon({ size = 14, color = '#000' }) {
  return (
    <View style={{ width: size, height: size }}>
      <Text style={{ color, fontSize: size }}>📍</Text>
    </View>
  );
}

function ChevronRightIcon({ size = 18, color = '#000' }) {
  return (
    <View style={{ width: size, height: size }}>
      <Text style={{ color, fontSize: size }}>›</Text>
    </View>
  );
}

export default Explore;