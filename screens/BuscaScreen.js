import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { TextInput, Text, Card } from 'react-native-paper';

const pontos = [
  { id: '1', nome: 'Praia X', distancia: '2km' },
  { id: '2', nome: 'Museu Y', distancia: '5km' },
];

export default function BuscaScreen() {
  const [busca, setBusca] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Pontos Turísticos</Text>
      <TextInput label="Buscar" value={busca} onChangeText={setBusca} />
      <FlatList
        data={pontos.filter(p => p.nome.includes(busca))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title title={item.nome} />
            <Card.Content>
              <Text>Distância: {item.distancia}</Text>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  card: { marginBottom: 10 },
});