import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { ArrowLeft, Camera, ChevronRight, Star, ThumbsUp, Gem } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiFetch, ENDPOINTS } from '../api/app';

const { width } = Dimensions.get('window');

const ListBookScreen = () => {
  const navigation = useNavigation();
  const [selectedGenre, setSelectedGenre] = useState('Fiction');
  const [selectedCondition, setSelectedCondition] = useState('Good');
  const [refreshing, setRefreshing] = useState(false);

  const [imageURL, setImageURL] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const genres = ['Fiction', 'Textbook', 'Sci-Fi', 'History', 'Fantasy'];

  const handleSubmit = async () => {
    const genreMap = {
      'Fiction': 'fiction',
      'Textbook': 'non_fiction',
      'Sci-Fi': 'sci_fi',
      'History': 'biography',
      'Fantasy': 'fantasy'
    };

    const conditionMap = {
      'New': 'brand_new',
      'Good': 'used',
      'Fair': 'fair'
    };

    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        alert('Please login first');
        navigation.navigate('Login');
        return;
      }

      const response = await apiFetch(ENDPOINTS.books, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          book: {
            title,
            author,
            year: parseInt(year),
            genre: genreMap[selectedGenre] || 'fiction',
            condition: conditionMap[selectedCondition] || 'used',
            price: parseFloat(price),
            description,
            image_url: imageURL,
          },
        }),
      });
      const data = await response.json();
      if (response.ok) {
        alert('Book added successfully!');
        navigation.goBack();
      } else {
        alert(data.errors.join(', '));
      }
    } catch (error) {
      alert('Network error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* --- HEADER --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>List Your Book</Text>
        <View style={{ width: 24 }} /> {/* Spacer to center title */}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              setRefreshing(false);
            }}
            tintColor="#fff"
          />
        }
      >

        {/* --- ADD BOOK COVER --- */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ADD BOOK COVER</Text>
          <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="Enter the URL of the book cover " value={imageURL} onChangeText={setImageURL} />
        </View>
        

        {/* --- FORM FIELDS --- */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Book Title</Text>
          <TextInput style={styles.input} placeholderTextColor="#64748b" value={title} onChangeText={setTitle} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Author</Text>
          <TextInput style={styles.input} placeholderTextColor="#64748b" value={author} onChangeText={setAuthor} />
        </View>

        {/* --- ROW FIELDS (EDITION & YEAR) --- */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
            <Text style={styles.label}>Edition</Text>
            <TextInput style={styles.input} placeholderTextColor="#64748b" />
          </View>
          <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
            <Text style={styles.label}>Year</Text>
            <TextInput style={styles.input} placeholderTextColor="#64748b" value={year} onChangeText={setYear} keyboardType="numeric" />
          </View>
        </View>

        {/* --- GENRE SELECT --- */}
        <Text style={styles.label}>Select Genre</Text>
        <View style={styles.genreContainer}>
          {genres.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setSelectedGenre(item)}
              style={[
                styles.genreChip,
                selectedGenre === item ? styles.genreActive : styles.genreInactive,
              ]}>
              <Text style={[
                styles.genreText,
                { color: selectedGenre === item ? '#fff' : '#1e293b' }
              ]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- CONDITION SELECT --- */}
        <Text style={styles.label}>Condition</Text>
        <View style={styles.conditionRow}>
          <ConditionCard 
            label="New" 
            icon={<Star size={20} color={selectedCondition === 'New' ? '#3b82f6' : '#64748b'} />} 
            isActive={selectedCondition === 'New'} 
            onPress={() => setSelectedCondition('New')} 
          />
          <ConditionCard 
            label="Good" 
            icon={<ThumbsUp size={20} color={selectedCondition === 'Good' ? '#3b82f6' : '#64748b'} />} 
            isActive={selectedCondition === 'Good'} 
            onPress={() => setSelectedCondition('Good')} 
          />
          <ConditionCard 
            label="Fair" 
            icon={<Gem size={20} color={selectedCondition === 'Fair' ? '#3b82f6' : '#64748b'} />} 
            isActive={selectedCondition === 'Fair'} 
            onPress={() => setSelectedCondition('Fair')} 
          />
        </View>

        {/* --- SECONDARY UPLOAD --- */}
        <TouchableOpacity style={styles.uploadSmall}>
          <Camera color="#3b82f6" size={20} />
          <Text style={styles.uploadTitleSmall}>Add Book State</Text>
          <Text style={styles.uploadSubSmall}>Tap here to upload a photo</Text>
        </TouchableOpacity>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Price</Text>
          <TextInput style={styles.input} placeholderTextColor="#64748b" keyboardType="numeric" value={price} onChangeText={setPrice} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            multiline 
            numberOfLines={4} 
            placeholderTextColor="#64748b" 
            value={description}
            onChangeText={setDescription}
          />
        </View>

        {/* --- SUBMIT BUTTON --- */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Add to Trove</Text>
          <ChevronRight color="#fff" size={20} />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

// Sub-component for Condition Cards
const ConditionCard = ({ label, icon, isActive, onPress }) => (
  <TouchableOpacity 
    onPress={onPress}
    style={[styles.condBox, isActive && styles.condBoxActive]}
  >
    <View style={[styles.radioOuter, isActive && styles.radioActive]}>
        {isActive && <View style={styles.radioInner} />}
    </View>
    {icon}
    <Text style={[styles.condText, isActive && styles.condTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a101d', // Dark Navy background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  uploadMain: {
    height: 180,
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  cameraCircle: {
    width: 50,
    height: 50,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  uploadTitle: {
    color: '#3b82f6',
    fontWeight: 'bold',
    fontSize: 16,
  },
  uploadSub: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
  label: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#161e2e',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
    color: '#fff',
  },
  textArea: {
    height: 100,
    paddingTop: 15,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genreChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 8,
  },
  genreActive: {
    backgroundColor: '#3b82f6',
  },
  genreInactive: {
    backgroundColor: '#cbd5e1',
  },
  genreText: {
    fontSize: 13,
    fontWeight: '600',
  },
  conditionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  condBox: {
    width: (width - 60) / 3,
    height: 90,
    backgroundColor: '#161e2e',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  condBoxActive: {
    borderColor: '#3b82f6',
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  condText: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 8,
  },
  condTextActive: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  radioOuter: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#64748b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {
    borderColor: '#3b82f6',
  },
  radioInner: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#3b82f6',
  },
  uploadSmall: {
    height: 80,
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 5,
  },
  uploadTitleSmall: {
    color: '#3b82f6',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 4,
  },
  uploadSubSmall: {
    color: '#64748b',
    fontSize: 10,
  },
  submitBtn: {
    backgroundColor: '#3b82f6',
    height: 55,
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
});

export default ListBookScreen;