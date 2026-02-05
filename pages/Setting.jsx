import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, RefreshControl, Linking, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiFetch, ENDPOINTS } from '../api/app';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [pushNotifications, setPushNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const handleLogout = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await apiFetch(ENDPOINTS.logout, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      if (response.ok) {
        await AsyncStorage.removeItem('userToken');
        navigation.navigate("Login");
      } else {
        alert("Logout failed");
      }
    } catch (error) {
      alert("Network error");
    }
  };

  const goChangePassword = () => navigation.navigate('ChangePassword');
  const goEmailPrefs = () => navigation.navigate('EmailPreferences');
  const [user, setUser] = React.useState(null);
  const goEditProfile = () => navigation.navigate('EditProfile', { user });

  const loadUser = React.useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) return;
      const r = await apiFetch(ENDPOINTS.me, { headers: { Authorization: `Bearer ${token}` } });
      if (r.ok) {
        const j = await r.json();
        setUser(j);
        if (j.settings) {
          setPushNotifications(!!j.settings.notifications);
        }
      }
    } catch (e) {}
  }, []);

  React.useEffect(() => {
    loadUser();
  }, [loadUser]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await loadUser();
    } finally {
      setRefreshing(false);
    }
  }, [loadUser]);

  const handleToggleNotifications = async (val) => {
    setPushNotifications(val);
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) throw new Error('Unauthorized');
      const res = await apiFetch(ENDPOINTS.settingsEmailPrefs, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ notifications: val }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        Alert.alert('Error', j.errors ? j.errors.join('\n') : 'Unable to save notification preference');
      }
    } catch (e) {
      Alert.alert('Network error', 'Could not save notification preference');
    }
  };

  const handleToggleDarkMode = async (val) => {
    setDarkMode(val);
    try {
      await AsyncStorage.setItem('darkMode', val ? '1' : '0');
    } catch (e) {
      // ignore
    }
  };

  const openHelp = () => {
    Linking.openURL('https://trove.app/help').catch(() => Alert.alert('Error', 'Unable to open help'));
  };

  const openPrivacy = () => {
    // navigate to in-app Terms screen if available
    if (navigation && navigation.navigate) {
      navigation.navigate('Terms');
      return;
    }
    Linking.openURL('https://trove.app/privacy').catch(() => Alert.alert('Error', 'Unable to open privacy policy'));
  };

  const contactSupport = () => {
    Linking.openURL('mailto:support@trove.app?subject=Support%20request').catch(() => Alert.alert('Error', 'Unable to open mail app'));
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>⚙️ Settings</Text>
        <Text style={styles.subHeader}>{user ? `${user.name} • ${user.email}` : 'Loading...'}</Text>
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.item} onPress={goChangePassword}>
          <Text style={styles.itemText}>Change Password</Text>
          <Text style={styles.itemSubText}>Last changed 3 months ago</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item} onPress={goEditProfile}>
          <Text style={styles.itemText}>Edit Profile</Text>
          <Text style={styles.itemSubText}>Name, username, photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item} onPress={goEmailPrefs}>
          <Text style={styles.itemText}>Email Preferences</Text>
          <Text style={styles.itemSubText}>Manage newsletters & notifications</Text>
        </TouchableOpacity>
      </View>

      {/* General Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>General</Text>
        <View style={styles.itemRow}>
          <Text style={styles.itemText}>Push Notifications</Text>
          <Switch
            value={pushNotifications}
            onValueChange={handleToggleNotifications}
            thumbColor={pushNotifications ? "#4a90e2" : "#888"}
          />
        </View>
        <View style={styles.itemRow}>
          <Text style={styles.itemText}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={handleToggleDarkMode}
            thumbColor={darkMode ? "#4a90e2" : "#888"}
          />
        </View>
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <TouchableOpacity style={styles.item} onPress={openHelp}>
          <Text style={styles.itemText}>Help & FAQ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item} onPress={openPrivacy}>
          <Text style={styles.itemText}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.item} onPress={contactSupport}>
          <Text style={styles.itemText}>Contact Support</Text>
        </TouchableOpacity>
      </View>

      {/* Log Out Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Trove Version 1.0.4 (Build 220)</Text>
        <Text style={styles.footerText}>Made with ♥️ for Students</Text>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212", // dark theme
    paddingHorizontal: 20,
  },
  header: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  headerText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  subHeader: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 5,
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    color: "#4a90e2",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  itemText: {
    color: "white",
    fontSize: 15,
  },
  itemSubText: {
    color: "#888",
    fontSize: 13,
    marginTop: 3,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  logoutButton: {
    marginTop: 30,
    backgroundColor: "#e74c3c",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 40,
    alignItems: "center",
  },
  footerText: {
    color: "#888",
    fontSize: 13,
  },
});
