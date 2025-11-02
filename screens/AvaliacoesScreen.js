import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';

const avaliacoes = [
  { id: '1', local: 'Praia X', comentario: 'Ótimo lugar!', estrelas: 5 },
  { id: '2', local: 'Restaurante Y', comentario: 'Comida deliciosa.', estrelas: 4 },
];

export default function AvaliacoesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Avaliações de Pontos Turísticos</Text>
      <FlatList
        data={avaliacoes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title title={item.local} />
            <Card.Content>
              <Text>{item.comentario}</Text>
              <Text>Estrelas: {item.estrelas}</Text>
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