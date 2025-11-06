// screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // No auth logic is present. This is purely for navigation demonstration.
  const handleLogin = () => {
    if (email) {
        // Simulates a successful login by replacing the current screen with Home
        Alert.alert('Login Successful (Simulated)', 'Returning to Home Screen.');
        navigation.replace('Home'); 
    } else {
        Alert.alert('Error', 'Please enter your email to simulate login.');
    }
  };

  return (
    <View style={styles.centerContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>NPMS Log In</Text>
        <Text style={styles.instructionText}>
            This version demonstrates navigation flow. Press "Simulate Log In" to finish the flow.
        </Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>School Email</Text>
          <TextInput
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            placeholder="role@npms.edu"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            onChangeText={setPassword}
            value={password}
            placeholder="••••••••"
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleLogin}
        >
          <Text style={styles.submitButtonText}>Simulate Log In</Text>
        </TouchableOpacity>
        
        <Text style={styles.linkText}>
          Need an account? 
          <Text 
            style={styles.link}
            onPress={() => navigation.navigate('Signup')}
          >
            {' '}Request Access
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    backgroundColor: '#f3f4f6', 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    padding: 32,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderTopWidth: 4,
    borderTopColor: '#059669', 
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#059669',
  },
  instructionText: {
    fontSize: 12,
    color: '#374151',
    marginBottom: 20,
    textAlign: 'center',
    paddingHorizontal: 5,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
  },
  input: {
    width: '100%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: 'white',
  },
  submitButton: {
    width: '100%',
    paddingVertical: 12,
    backgroundColor: '#059669',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginTop: 8,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
  linkText: {
    marginTop: 24,
    textAlign: 'center',
    fontSize: 14,
    color: '#4b5563',
  },
  link: {
    color: '#059669',
    fontWeight: '500',
  },
});

export default LoginScreen;