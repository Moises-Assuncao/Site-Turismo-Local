import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput label="E-mail" value={email} onChangeText={setEmail} />
      <TextInput label="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <Button mode="contained" onPress={() => navigation.navigate('Home')}>Entrar</Button>
      <Button onPress={() => navigation.navigate('Cadastro')}>Cadastrar-se</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
});