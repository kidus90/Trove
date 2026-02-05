import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { apiFetch, ENDPOINTS } from '../api/app';

export default function SignUpScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const Navigation=useNavigation();

  const handleSignUp = async () => {
    if (!email.endsWith("@bitscollege.edu.et")) {
      alert("Please use your bitscollege.edu.et email for verification.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    try {
      const response = await apiFetch(ENDPOINTS.users, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: {
            name: fullName,
            email: email,
            password: password,
            password_confirmation: confirmPassword,
          },
        }),
      });
      const data = await response.json();
      if (response.ok) {
        alert("Account created successfully!");
        Navigation.navigate("Login");
      } else {
        alert(data.errors.join(', '));
      }
    } catch (error) {
      alert("Network error");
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

      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Icon name="book-open-page-variant" size={36} color="#3b82f6" />
        </View>
        <Text style={styles.joinTitle}>Join Trove</Text>
        <Text style={styles.subtitle}>
          Start swapping textbooks with students on your campus today.
        </Text>
      </View>

      {/* Full Name */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          placeholderTextColor="#9aa4b2"
          value={fullName}
          onChangeText={setFullName}
        />
        <Icon name="account" size={20} color="#9aa4b2" />
      </View>

      {/* University Email */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="University Email"
          placeholderTextColor="#9aa4b2"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Icon name="school" size={20} color="#9aa4b2" />
      </View>
      <Text style={styles.note}>
        Please use your bitscollege.edu.et email for verification.
      </Text>

      {/* Password */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#9aa4b2"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword((s) => !s)}>
          <Icon
            name={showPassword ? "eye-off" : "eye"}
            size={20}
            color="#9aa4b2"
          />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#9aa4b2"
          secureTextEntry={!showConfirm}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity onPress={() => setShowConfirm((s) => !s)}>
          <Icon name={showConfirm ? "eye-off" : "lock"} size={20} color="#9aa4b2" />
        </TouchableOpacity>
      </View>

      {/* Terms */}
      <Text style={styles.terms}>
        By signing up, you agree to our <Text style={styles.linkInline}>Terms of Service</Text> and <Text style={styles.linkInline}>Privacy Policy</Text>.
      </Text>

      {/* Create Account Button */}
      <TouchableOpacity style={styles.button} onPress={() => Navigation.navigate("Terms", {
        name: fullName,
        email: email,
        password: password,
        password_confirmation: confirmPassword
      })}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      {/* Log In */}
      <View style={{ marginTop: 18, alignItems: "center" }}>
        <Text style={styles.haveAccount}>Already have an account? <Text style={styles.loginLink}>Log In</Text></Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
    backgroundColor: "#0b1520",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  headerTitle: {
    color: "#e6eefc",
    fontSize: 16,
    fontWeight: "600",
  },
  hero: {
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 40,
    backgroundColor: "#0f2a4a",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  joinTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    color: "#9aa4b2",
    textAlign: "center",
    fontSize: 13,
    paddingHorizontal: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f1b24",
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    color: "#e6eefc",
    fontSize: 15,
  },
  note: {
    fontSize: 12,
    color: "#3b82f6",
    marginBottom: 12,
    marginLeft: 4,
  },
  terms: {
    fontSize: 12,
    color: "#7f8b96",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 14,
    paddingHorizontal: 10,
  },
  linkInline: {
    color: "#69a6ff",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#2da3ff",
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: "center",
    marginTop: 6,
  },
  buttonText: {
    color: "#072038",
    fontWeight: "700",
    fontSize: 16,
  },
  haveAccount: {
    color: "#9aa4b2",
    fontSize: 13,
  },
  loginLink: {
    color: "#69a6ff",
    fontWeight: "700",
  },
});