import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const AddBook= () => {
  const [selectedGenre, setSelectedGenre] = useState('Fiction');
  const [selectedCondition, setSelectedCondition] = useState('Good');

  const genres = ['Fiction', 'Textbook', 'Sci-Fi', 'History', 'Fantasy'];
  const conditions = [
    { id: 'New', label: 'New', icon: '★' },
    { id: 'Good', label: 'Good', icon: '👍' },
    { id: 'Fair', label: 'Fair', icon: '💎' },
  ];

  return (
    // SafeAreaView ensures content doesn't go under the notch or home indicator
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* HEADER - Fixed at the top */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>List Your Book</Text>
        <View style={{ width: 24 }} /> 
      </View>

      {/* KEYBOARD AVOIDING VIEW - Prevents keyboard from covering inputs */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* SCROLLVIEW - This makes the whole form scrollable */}
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          
          {/* 1. Add Book Cover Section */}
          <TouchableOpacity style={styles.coverUploadBox}>
            <View style={styles.iconCircle}>
              <Text style={styles.cameraEmoji}>📷</Text>
            </View>
            <Text style={styles.uploadLinkText}>Add Book Cover</Text>
            <Text style={styles.uploadSubText}>Tap here to upload a photo</Text>
          </TouchableOpacity>

          {/* 2. Text Inputs */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>Book Title</Text>
            <TextInput style={styles.textInputPill} placeholder="Book Title" placeholderTextColor="#4f5b70" />
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.label}>Author</Text>
            <TextInput style={styles.textInputPill} placeholder="Author" placeholderTextColor="#4f5b70" />
          </View>

          <View style={styles.rowBetween}>
            <View style={{ width: '48%' }}>
              <Text style={styles.label}>Edition</Text>
              <TextInput style={styles.textInputPill} placeholder="Edition" placeholderTextColor="#4f5b70" />
            </View>
            <View style={{ width: '48%' }}>
              <Text style={styles.label}>Year</Text>
              <TextInput style={styles.textInputPill} placeholder="Year" keyboardType="numeric" placeholderTextColor="#4f5b70" />
            </View>
          </View>

          {/* 3. Genre Selection */}
          <Text style={styles.label}>Select Genre</Text>
          <View style={styles.genreWrap}>
            {genres.map((genre) => (
              <TouchableOpacity
                key={genre}
                onPress={() => setSelectedGenre(genre)}
                style={[
                  styles.genreChip,
                  selectedGenre === genre ? styles.chipBlue : styles.chipGrey
                ]}
              >
                <Text style={[styles.genreText, selectedGenre === genre ? {color: '#fff'} : {color: '#333'}]}>
                  {genre}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 4. Condition Selection */}
          <Text style={styles.label}>Condition</Text>
          <View style={styles.conditionRow}>
            {conditions.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => setSelectedCondition(item.id)}
                style={[
                  styles.condCard,
                  selectedCondition === item.id ? styles.condCardActive : styles.condCardInactive
                ]}
              >
                <View style={styles.selectionIndicator}>
                   <View style={[styles.radioOuter, selectedCondition === item.id && styles.radioActive]}>
                      {selectedCondition === item.id && <View style={styles.radioInner} />}
                   </View>
                </View>
                <Text style={[styles.condEmoji, selectedCondition === item.id && {color: '#3491f5'}]}>{item.icon}</Text>
                <Text style={styles.condText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 5. Add Book Stats */}
          <TouchableOpacity style={styles.statsUploadBox}>
            <View style={styles.smallIconCircle}>
              <Text style={{fontSize: 16}}>📷</Text>
            </View>
            <View>
              <Text style={styles.uploadLinkTextSmall}>Add Book Stats</Text>
              <Text style={styles.uploadSubTextSmall}>Tap here to upload a photo</Text>
            </View>
          </TouchableOpacity>

          {/* 6. Price & Description */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>Price</Text>
            <TextInput style={styles.textInputPill} placeholder="Price" keyboardType="numeric" placeholderTextColor="#4f5b70" />
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.label}>Description</Text>
            <TextInput 
              style={[styles.textInputPill, styles.textArea]} 
              multiline 
              placeholder="Description" 
              placeholderTextColor="#4f5b70"
            />
          </View>

          {/* 7. Final Button */}
          <TouchableOpacity style={styles.submitBtn}>
            <Text style={styles.submitBtnText}>Add to Trove</Text>
            <Text style={styles.submitBtnArrow}>→</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0a0e1a', // Exact background from image
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  backArrow: { color: '#fff', fontSize: 24 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  
  // ScrollView Configuration
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40, // Important: gives space at the bottom for scrolling
  },

  // UI Components
  coverUploadBox: {
    height: 180,
    backgroundColor: '#121928',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#1e2738',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1c263d',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cameraEmoji: { fontSize: 24 },
  uploadLinkText: { color: '#3491f5', fontSize: 16, fontWeight: 'bold' },
  uploadSubText: { color: '#6d7a91', fontSize: 12, marginTop: 4 },

  inputSection: { marginBottom: 20 },
  label: { color: '#fff', fontSize: 14, fontWeight: 'bold', marginBottom: 10 },
  textInputPill: {
    backgroundColor: '#121928',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  
  genreWrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 },
  genreChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  chipBlue: { backgroundColor: '#3491f5' },
  chipGrey: { backgroundColor: '#ced4da' },
  genreText: { fontWeight: 'bold', fontSize: 13 },

  conditionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  condCard: {
    width: (width - 60) / 3, // Responsive width based on screen size
    height: 100,
    backgroundColor: '#121928',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  condCardActive: { borderColor: '#3491f5' },
  condCardInactive: { borderColor: 'transparent' },
  selectionIndicator: { position: 'absolute', top: 8, right: 8 },
  radioOuter: { 
    width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: '#4f5b70',
    justifyContent: 'center', alignItems: 'center' 
  },
  radioActive: { borderColor: '#3491f5' },
  radioInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#3491f5' },
  condEmoji: { fontSize: 22, marginBottom: 5, color: '#4f5b70' },
  condText: { color: '#6d7a91', fontSize: 12, fontWeight: 'bold' },

  statsUploadBox: {
    flexDirection: 'row',
    backgroundColor: '#121928',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#1e2738',
  },
  smallIconCircle: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#1c263d',
    justifyContent: 'center', alignItems: 'center', marginRight: 15
  },
  uploadLinkTextSmall: { color: '#3491f5', fontSize: 14, fontWeight: 'bold' },
  uploadSubTextSmall: { color: '#6d7a91', fontSize: 10 },

  textArea: { height: 100, textAlignVertical: 'top' },

  submitBtn: {
    backgroundColor: '#3491f5',
    height: 55,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  submitBtnArrow: { color: '#fff', fontSize: 20, marginLeft: 10 },
});

export default AddBook;