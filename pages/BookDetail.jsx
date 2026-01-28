import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Coin from "../components/Coin.js";

export default function BookDetail() {
  const navigation = useNavigation();
  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerLeft} onPress={() => navigation.goBack()}>
          <Text style={styles.icon}>{'←'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Details</Text>
        <View style={styles.pointsBadge}>
          <Coin />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image area */}
        <View style={styles.imageArea}>
          <Image 
            source={require("../assets/batman-vengeance-of-bane-one-shot-cover-chuck-dixon.jpg")} 
            style={styles.bookImage} 
            resizeMode="contain"
          />
        </View>
      
        {/* Main card */}
        <View style={styles.cardContainer}>
          <View style={styles.pillRow}>
            <View style={styles.pill}> 
              <Text style={styles.pillText}>Exchange in Progress</Text>
            </View>
          </View>

          <Text style={styles.title}>Introduction to Algorithms</Text>
          <Text style={styles.author}>Thomas H. Cormen</Text>

          <View style={styles.swapCard}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=alex' }} style={styles.avatar} />
            <View style={styles.swapTextWrap}>
              <Text style={styles.swapSmall}>Swapping with</Text>
              <Text style={styles.swapName}>Alex M.</Text>
            </View>
            <View style={styles.chatIcon}>
              <MaterialCommunityIcons name="chat-outline" size={22} color="#9fe0ff" />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Book Details</Text>

          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Genre</Text>
              <Text style={styles.gridItemValue}>Comp Sci</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Published</Text>
              <Text style={styles.gridItemValue}>2022</Text>
            </View>
          </View>

          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Edition</Text>
              <Text style={styles.gridItemValue}>4th Edition</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Condition</Text>
              <Text style={styles.gridItemValue}>Used - Good</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <View style={styles.descBox}>
            <Text style={styles.descText}>
              Great condition, only a few highlighter marks on chapter 3. Need
              this gone ASAP for next semester credits. The spine is intact and
              there are no missing pages.
            </Text>
          </View>

          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Mark as Received</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton}>
            <Text style={styles.linkText}>Report Issue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#07121a',
  },
  header: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#07121a',
  },
  headerLeft: {
    position: 'absolute',
    left: 12,
    top: 18,
  },
  icon: {
    color: '#ffffff',
    fontSize: 22,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  pointsBadge: {
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: '#152a33',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#283f50',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  imageArea: {
    backgroundColor: '#07121a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  bookImage: {
    width: 220,
    height: 320,
    borderRadius: 12,
  },
  cardContainer: {
    backgroundColor: '#07121a',
    marginTop: -20,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  pillRow: {
    alignItems: 'flex-start',
    marginTop: 4,
    marginBottom: 10,
  },
  pill: {
    backgroundColor: '#223b55',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  pillText: {
    color: '#bfe9ff',
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    color: '#ffffff',
    fontWeight: '800',
    marginTop: 6,
  },
  author: {
    color: '#2ea6ff',
    marginTop: 6,
    marginBottom: 12,
    fontWeight: '600',
  },
  swapCard: {
    backgroundColor: '#0b2630',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  swapTextWrap: {
    flex: 1,
  },
  swapSmall: {
    color: '#9fbfc8',
    fontSize: 12,
  },
  swapName: {
    color: '#ffffff',
    fontWeight: '700',
    marginTop: 2,
  },
  chatIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#152a33',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    color: '#bfe9ff',
    fontWeight: '700',
    marginTop: 6,
    marginBottom: 8,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  gridItem: {
    backgroundColor: '#0b2630',
    flex: 0.48,
    padding: 12,
    borderRadius: 10,
  },
  gridItemLabel: {
    color: '#7fb4bf',
    fontSize: 12,
  },
  gridItemValue: {
    color: '#ffffff',
    marginTop: 8,
    fontWeight: '700',
  },
  descBox: {
    backgroundColor: '#0b2630',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  descText: {
    color: '#bcdfe6',
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: '#2ea6ff',
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '800',
  },
  linkButton: {
    alignItems: 'center',
    marginTop: 12,
  },
  linkText: {
    color: '#9fbfc8',
  },
});
