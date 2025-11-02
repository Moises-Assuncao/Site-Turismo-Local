import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Turismo Local</Text>
      <Button mode="contained" onPress={() => navigation.navigate('Busca')}>Buscar Pontos Turísticos</Button>
      <Button mode="contained" onPress={() => navigation.navigate('Avaliacoes')}>Avaliações</Button>
      <Button mode="contained" onPress={() => navigation.navigate('Publicacao')}>Publicar Experiência</Button>
      <Button mode="contained" onPress={() => navigation.navigate('Perfil')}>Perfil</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
});