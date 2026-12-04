
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import {loginUser} from '../../services/api';
import {saveTokens} from '../../services/authStorage';

const LoginScreen = ({navigation}: any) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  

const handleLogin = async () => {
  if (!phone || !password) {
    Alert.alert('Error', 'Please enter phone number and password');
    return;
  }

  try {
    const data = await loginUser(phone, password);

    await saveTokens(data.access, data.refresh);

    Alert.alert('Success', 'Login successful! Tokens saved.', [
  {
    text: 'Continue',
    onPress: () => navigation.replace('Home'),
  },
]);
    console.log('JWT tokens saved successfully');

  } catch (error: any) {
    Alert.alert('Login Failed', error.message);
  }
};



  return (
    <View style={styles.container}>
      <Text style={styles.title}>Credit Book</Text>
      <Text style={styles.subtitle}>Welcome Back!</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        maxLength={10}
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.registerContainer}>
        <Text>Don't have an account? </Text>

        <Text
          style={styles.registerText}
          onPress={() => navigation.navigate('Register')}>
          Register
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F5F7FA',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#176B45',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#555',
    marginBottom: 35,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 15,
    marginBottom: 18,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#176B45',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  registerText: {
    color: '#176B45',
    fontWeight: 'bold',
  },
});

export default LoginScreen;
