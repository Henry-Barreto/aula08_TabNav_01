import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.corpo}>
        <Text style={styles.titulo}>Página Home</Text>
        <Text style={styles.subtitulo}>Bem-vindo(a)</Text>
        <Text style={styles.descricao}>
          COMPONENTE{'\n'}
          <Text style={styles.destaque}>Tab Navigation</Text>
        </Text>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeText}>HENRIQUE BARRETO SILVA 29/05/2026</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f2ff',
  },
  corpo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  descricao: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  destaque: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0066ff',
  },
  rodape: {
    paddingVertical: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  rodapeText: {
    fontSize: 14,
    color: '#666',
  },
});
