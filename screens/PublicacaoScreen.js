import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';

export default function PublicacaoScreen() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Publicar Experiência</Text>
      <TextInput label="Título" value={titulo} onChangeText={setTitulo} />
      <TextInput label="Descrição" value={descricao} onChangeText={setDescricao} multiline />
      <Button mode="contained" onPress={() => alert('Publicado!')}>Publicar</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
});