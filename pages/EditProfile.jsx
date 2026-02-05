import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, RefreshControl } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

export default function EditProfile() {
  const navigation = useNavigation();
  const [name, setName] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [profilePic, setProfilePic] = React.useState('');
  const [refreshing, setRefreshing] = React.useState(false);

  const loadMe = React.useCallback(async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const r = await apiFetch(ENDPOINTS.me, { headers: { Authorization: `Bearer ${token}` } });
      if (r.ok) {
        const json = await r.json();
        setName(json.name || '');
        setEmail(json.email || '');
        setUsername(json.username || json.email || '');
      }
    } catch (e) {}
  }, []);

  React.useEffect(() => {
    loadMe();
  }, [loadMe]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await loadMe();
    } finally {
      setRefreshing(false);
    }
  }, [loadMe]);

  const submit = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const res = await apiFetch(ENDPOINTS.settingsProfile, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, username, email, profile_pic: profilePic }),
      });
      const json = await res.json();
      if (res.ok) {
        Alert.alert('Saved');
        navigation.goBack();
      } else {
        Alert.alert('Error', json.errors ? json.errors.join('\n') : 'Unable to save');
      }
    } catch (e) {
      Alert.alert('Network error');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
    >
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text style={styles.label}>Username</Text>
      <TextInput value={username} onChangeText={setUsername} style={styles.input} />
      <Text style={styles.label}>Email</Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
      <Text style={styles.label}>Profile picture URL</Text>
      <TextInput value={profilePic} onChangeText={setProfilePic} style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Save profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#121212' },
  label: { color: '#ddd', marginTop: 12 },
  input: { backgroundColor: '#222', color: 'white', padding: 10, borderRadius: 6, marginTop: 6 },
  button: { marginTop: 20, backgroundColor: '#4a90e2', padding: 12, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600' },
});
