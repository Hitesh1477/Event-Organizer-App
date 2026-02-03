import React, { useState } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { Button } from 'react-native-paper';
import { supabase } from '../supabaseClient';

const SignupScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const signUpUser = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password.');
      return;
    }

    setLoading(true);

    // Check if email already exists
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      Alert.alert('Database Error', fetchError.message);
      setLoading(false);
      return;
    }

    if (existingUser) {
      Alert.alert('Error', 'Email already registered. Please log in.');
      setLoading(false);
      return;
    }

    // Proceed with Supabase Auth signup
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      Alert.alert('Signup Failed', error.message);
    } else if (data.user) {
      // Insert user details into 'users' table
      const { error: insertError } = await supabase
        .from('users')
        .insert([{ id: data.user.id, email }]);

      if (insertError) {
        Alert.alert('Database Error', insertError.message);
      } else {
        Alert.alert('Success', 'Signup successful! Please check your email to verify.');
        navigation.navigate('Login');
      }
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {loading ? (
        <ActivityIndicator size="large" color="#6200ee" />
      ) : (
        <Button mode="contained" onPress={signUpUser}>Sign Up</Button>
      )}
      <Text onPress={() => navigation.navigate('Login')} style={styles.link}>
        Already have an account? Login
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { height: 50, borderColor: '#ccc', borderWidth: 1, marginBottom: 10, paddingHorizontal: 10, borderRadius: 5 },
  link: { marginTop: 10, color: 'blue', textAlign: 'center' },
});

export default SignupScreen;
