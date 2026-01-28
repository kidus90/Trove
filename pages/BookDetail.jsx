import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';


export default function BookDetail({ route, navigation }) {
  const book = (route && route.params && route.params.book) || {
    title: 'None',
    author: 'Unknown',
    cover: null,
    condition: 'Unknown',
    genre: 'Comp Sci',
    published: '0',
    edition: 'Unknown',
    partner: 'Unknown',
  };
  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerLeft}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 30, bottom: 10, left: 10, right: 10 }}
        >
          <Icon name="arrow-left" style={styles.icon} />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {/* Image area */}
        <View style={styles.imageArea}>
          {book.cover ? (
            <Image
              source={typeof book.cover === 'string' ? { uri: book.cover } : book.cover}
              style={styles.imageCover}
              resizeMode="cover"
            />
          ) : null}
        </View>
      
        {/* Main card */}
        <View style={styles.cardContainer}>
          <View style={styles.pillRow}>
            <View style={styles.pill}> 
              <Text style={styles.pillText}>Exchange in Progress</Text>
            </View>
          </View>

          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>{book.author}</Text>

          <View style={styles.swapCard}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=alex' }} style={styles.avatar} />
            <View style={styles.swapTextWrap}>
              <Text style={styles.swapSmall}>Swapping with</Text>
              <Text style={styles.swapName}>{book.partner}</Text>
            </View>
            <View style={styles.chatIcon}>
              <MaterialCommunityIcons name="chat-outline" size={22} color="#9fe0ff" />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Book Details</Text>

          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Genre</Text>
              <Text style={styles.gridItemValue}>{book.genre || '—'}</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Published</Text>
              <Text style={styles.gridItemValue}>{book.published || '—'}</Text>
            </View>
          </View>

          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Edition</Text>
              <Text style={styles.gridItemValue}>{book.edition || '—'}</Text>
            </View>
            <View style={styles.gridItem}>
              <Text style={styles.gridItemLabel}>Condition</Text>
              <Text style={styles.gridItemValue}>{book.condition || '—'}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: 0,
    backgroundColor: '#0f1a20',
    paddingTop: 12,
    paddingBottom: 12,
  },
  headerLeft: {
    zIndex: 10,
    position: 'absolute',
    left: 15,
    top: 38,
  },
  icon: {
    color: '#ffffff',
    fontSize: 22,
    borderRadius: 20,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  scrollView: {
    flex: 1,
  },
  imageArea: {
    height: 300,
    backgroundColor: '#0f1a20',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  imageCover: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  dotsRow: {
    position: 'absolute',
    bottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2e4956',
    marginHorizontal: 6,
  },
  dotActive: {
    backgroundColor: '#2ea6ff',
  },
  cardContainer: {
    backgroundColor: '#07121a',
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
