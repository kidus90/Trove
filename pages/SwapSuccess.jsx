import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";

// --- Mock Data ---
const userData = {
  you: {
    book1: 'Calculus Early Transc.',
    book2: 'Calculus II',
    profileInitials: 'ME',
  },
  alex: {
    name: 'Alex', // Assuming Alex is the other party
    book1: 'World History 101',
    book2: 'History 101',
    profilePicPlaceholder: 'https://picsum.photos/30/30', // Placeholder for Alex's circle
  },
};

const meetup = {
  location: 'Student Center, Main Hall',
  locationLabel: 'Meeting Point',
  time: 'Tomorrow, 2:00 PM',
  timeLabel: 'Proposed Time',
};

// --- Main Swap Success Screen Component ---
const SwapSuccess = () => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setRefreshing(false);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A202C" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Confirmation</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
      >
        {/* Success Icon */}
        <View style={styles.successIconContainer}>
          <Icon name="check" size={50} color="white" />
        </View>

        {/* Main Title and Subtitle */}
        <Text style={styles.mainTitle}>Swap Successful!</Text>
        <Text style={styles.subtitle}>
          You have successfully agreed to exchange books with {userData.alex.name}.
        </Text>

        {/* Exchange Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Exchange Summary</Text>
          <View style={styles.exchangeSummaryContent}>
            {/* Your Books */}
            <View style={styles.bookColumn}>
              <Text style={styles.bookTopText}>{userData.you.book1}</Text>
              <View style={styles.profileCircle}>
                <Text style={styles.profileInitials}>{userData.you.profileInitials}</Text>
              </View>
              <Text style={styles.bookBottomText}>{userData.you.book2}</Text>
            </View>

            {/* Swap Icon */}
            <Icon name="swap-horizontal" size={30} color="#61AFEF" />

            {/* Alex's Books */}
            <View style={styles.bookColumn}>
              <Text style={styles.bookTopText}>{userData.alex.book1}</Text>
                            <View style={styles.profileCircle} /> {/* Blank circle for Alex */}
              <Text style={styles.bookBottomText}>{userData.alex.book2}</Text>
            </View>
          </View>
        </View>

        {/* Meeting Point Card */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Icon name="map-marker-outline" size={24} color="#61AFEF" />
            <View style={styles.detailContent}>
              <Text style={styles.detailValue}>{meetup.location}</Text>
              <Text style={styles.detailLabel}>{meetup.locationLabel}</Text>
            </View>
          </View>
        </View>

        {/* Proposed Time Card */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Icon name="clock-time-three-outline" size={24} color="#61AFEF" />
            <View style={styles.detailContent}>
              <Text style={styles.detailValue}>{meetup.time}</Text>
              <Text style={styles.detailLabel}>{meetup.timeLabel}</Text>
            </View>
          </View>
        </View>

        {/* Chat Instruction Card */}
        <View style={styles.chatInstructionCard}>
          <Icon name="message-text-outline" size={24} color="#61AFEF" />
          <Text style={styles.chatInstructionText}>
            You can now chat with {userData.alex.name} to coordinate the final details of your swap.
          </Text>
        </View>
      </ScrollView>

      {/* Done Button */}
      <TouchableOpacity style={styles.doneButton} onPress={() => console.log('Done button pressed')}>
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A202C', // Dark background color
  },
  scrollViewContent: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  // Header
  header: {
    paddingVertical: 15,
    backgroundColor: '#1F2937',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#333A4C',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E0E0E0',
  },
  // Success Icon
    successIconContainer: {
    backgroundColor: '#61AFEF', // Blue checkmark background
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    // White ring
    borderWidth: 5,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#C4C4C4',
    textAlign: 'center',
    marginHorizontal: 30,
    marginTop: 10,
    lineHeight: 22,
  },
  // Card styles (generic for summary, location, time)
  card: {
    backgroundColor: '#1F2937', // Slightly darker than main background
    borderRadius: 15,
    width: '100%',
    padding: 20,
    marginTop: 25,
    // Shadow for web
    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.3)',
    // Shadow for Android
    elevation: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E0E0E0',
    marginBottom: 15,
  },
  // Exchange Summary Specific
  exchangeSummaryContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookColumn: {
    flex: 1, // Distribute space
    alignItems: 'center',
  },
  bookTopText: {
    color: '#C4C4C4',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 5,
  },
  profileCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#333A4C', // Placeholder background for ME/Alex
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  profileInitials: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bookBottomText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 5,
  },
  // Detail Row (for location & time cards)
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailContent: {
    marginLeft: 15,
  },
  detailValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  detailLabel: {
    color: '#C4C4C4',
    fontSize: 13,
  },
  // Chat Instruction Card
  chatInstructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 15,
    width: '100%',
    padding: 20,
    marginTop: 25,
    // Shadow for web
    boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.3)',
    // Shadow for Android
    elevation: 10,
  },
  chatInstructionText: {
    color: '#C4C4C4',
    fontSize: 15,
    marginLeft: 15,
    flex: 1, // Allows text to wrap and fill space
    lineHeight: 22,
  },
  // Done Button
doneButton: {
  backgroundColor: '#61AFEF', // Blue button
  borderRadius: 12,
  paddingVertical: 15,
  paddingHorizontal: 40, // extra horizontal padding for better look
  alignSelf: 'center',   // ensures the button is centered
  width: '80%',          // narrower width for equal left/right spacing
  marginBottom: 20,      // space from bottom of screen
  marginTop: 30,         // space from content above
},
doneButtonText: {
  color: 'white',
  fontSize: 18,
  fontWeight: 'bold',
  textAlign: 'center',   // ensures text is centered inside
},

});

export default SwapSuccess;
       
