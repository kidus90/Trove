import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

export default function EmailPreferences() {
  const navigation = useNavigation();
  const [newsletter, setNewsletter] = React.useState(true);
  const [notifications, setNotifications] = React.useState(true);

  React.useEffect(() => {
    // Optionally fetch current settings from /me
    (async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const r = await apiFetch(ENDPOINTS.me, { headers: { Authorization: `Bearer ${token}` } });
        if (r.ok) {
          const json = await r.json();
          if (json.settings) {
            setNewsletter(!!json.settings.newsletter);
            setNotifications(!!json.settings.notifications);
          }
        }
      } catch (e) {}
    })();
  }, []);

  const submit = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const res = await apiFetch(ENDPOINTS.settingsEmailPrefs, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ newsletter, notifications }),
      });
      if (res.ok) {
        Alert.alert('Saved');
        navigation.goBack();
      } else {
        const j = await res.json();
        Alert.alert('Error', j.errors ? j.errors.join('\n') : 'Unable to save');
      }
    } catch (e) {
      Alert.alert('Network error');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Newsletter</Text>
        <Switch value={newsletter} onValueChange={setNewsletter} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#121212' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 },
  label: { color: '#ddd' },
  button: { marginTop: 30, backgroundColor: '#4a90e2', padding: 12, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600' },
});
