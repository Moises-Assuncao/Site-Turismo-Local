  import React, { useState } from 'react';
  import { View, StyleSheet } from 'react-native';
  import { TextInput, Button, Text } from 'react-native-paper';

  export default function CadastroScreen({ navigation }) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [telefone, setTelefone] = useState('');
    const [localizacao, setLocalizacao] = useState('');

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Cadastro</Text>
        <TextInput label="Nome" value={nome} onChangeText={setNome} />
        <TextInput label="E-mail" value={email} onChangeText={setEmail} />
        <TextInput label="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
        <TextInput label="Telefone" value={telefone} onChangeText={setTelefone} />
        <TextInput label="Localização (Bairro, Rua, CEP)" value={localizacao} onChangeText={setLocalizacao} />
        <Button mode="contained" onPress={() => navigation.navigate('Login')}>Cadastrar</Button>
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center' },
    title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  });
  