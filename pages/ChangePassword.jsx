import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, RefreshControl } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { apiFetch, ENDPOINTS } from '../api/app';

export default function ChangePassword() {
  const navigation = useNavigation();
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [passwordConfirmation, setPasswordConfirmation] = React.useState('');
  const [refreshing, setRefreshing] = React.useState(false);

  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const res = await apiFetch(ENDPOINTS.settingsPassword, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ current_password: currentPassword, password, password_confirmation: passwordConfirmation }),
      });
      const json = await res.json();
      if (res.ok) {
        Alert.alert('Success', 'Password updated');
        navigation.goBack();
      } else {
        Alert.alert('Error', json.error || (json.errors && json.errors.join('\n')) || 'Unable to update');
      }
    } catch (err) {
      Alert.alert('Network error');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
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
      <Text style={styles.label}>Current password</Text>
      <TextInput secureTextEntry value={currentPassword} onChangeText={setCurrentPassword} style={styles.input} />
      <Text style={styles.label}>New password</Text>
      <TextInput secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
      <Text style={styles.label}>Confirm new password</Text>
      <TextInput secureTextEntry value={passwordConfirmation} onChangeText={setPasswordConfirmation} style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Change password</Text>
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
