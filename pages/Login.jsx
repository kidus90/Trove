import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {

  const user = [
    { email: "Heaven.addis@bitscollege.edu.et", password: "0000" },
    { email: "kidus.amare@bitscollege.edu.et", password: "1111" }, 
    { email: "dagim.adgolign@bitscollege.edu.et", password: "1234" }
    { email: "dagim.adgolign@bitscollege.edu.et", password: "0000" }
  ];

  const navigation = useNavigation();
  const handleLogin = (email, password) => {
    const currentUser = user.find(u => u.email === email && u.password === password);
    if (currentUser) {
      navigation.navigate("MainTabs", { screen: "My Swap" });
    } else {
      alert("Invalid email or password");
    }
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Book Icon */}
      <Ionicons name="book" size={48} color="#4A90E2" style={styles.icon} />

      {/* Welcome Text */}
      <Text style={styles.title}>Welcome to Trove</Text>
      <Text style={styles.subtitle}>Swap books, save money.</Text>

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Email or Username"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={(text) => setEmail(text)}
      />

      {/* Password Input */}
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#aaa"
          secureTextEntry={!passwordVisible}
          value={password}
          onChangeText={(text) => setPassword(text)}
        />
        <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
          <Ionicons
            name={passwordVisible ? "eye" : "eye-off"}
            size={24}
            color="#aaa"
          />
        </TouchableOpacity>
      </View>

      {/* Forgot Password */}
      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => handleLogin(email, password)}
      >
        <Text style={styles.loginText}>Log In</Text>
      </TouchableOpacity>

      {/* Or Continue With */}
      <Text style={styles.or}>Or continue with</Text>

      {/* Google Button */}
      <TouchableOpacity style={styles.googleButton}>
        <Ionicons name="logo-google" size={20} color="#000" />
        <Text style={styles.googleText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Sign Up Prompt */}
      <Text style={styles.signup}>
        Don't have an account?
        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.signupLink}> Sign Up</Text>
        </TouchableOpacity>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 24,
    justifyContent: "center",
  },
  icon: {
    alignSelf: "center",
    marginBottom: 16,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#aaa",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
  },
  input: {
    backgroundColor: "#1E1E1E",
    color: "#fff",
    padding: 14,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#333",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E1E1E",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  passwordInput: {
    flex: 1,
    color: "#fff",
    height: 50,
  },
  forgot: {
    color: "#4A90E2",
    textAlign: "right",
    marginBottom: 24,
  },
  loginButton: {
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 24,
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  or: {
    color: "#aaa",
    textAlign: "center",
    marginBottom: 16,
  },
  googleButton: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 32,
  },
  googleText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "500",
  },
  signup: {
    color: "#aaa",
    textAlign: "center",
  },
  signupLink: {
    color: "#4A90E2",
    fontWeight: "bold",
  },
});