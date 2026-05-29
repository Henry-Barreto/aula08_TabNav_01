import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function Contato() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleEnviar = () => {
    if (nome.trim() === '' || mensagem.trim() === '') {
      Alert.alert('Atenção', 'Por favor, preenchea todos os campos!');
      return;
    }
    Alert.alert('Sucesso', `Obrigado ${nome}! Sua mensagem foi enviada.`);
    setNome('');
    setMensagem('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Entre em Contato</Text>

      <View style={styles.contatoInfo}>
        <Text style={styles.subtitulo}>Informações de Contato</Text>
        <Text style={styles.texto}>Celular: (41) 99999-9999</Text>
        <Text style={styles.texto}>Email: professor@email.com</Text>
        <Text style={styles.texto}>LinkedIn: linkedin.com/in/professor</Text>
        <Text style={styles.texto}>Instagram: @professor.dev</Text>
        <Text style={styles.texto}>YouTube: youtube.com/@canaldev</Text>
        <Text style={styles.texto}>Curitiba - PR</Text>
      </View>

      <View style={styles.formulario}>
        <Text style={styles.subtitulo}>Enviar Mensagem</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Digite sua mensagem"
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={mensagem}
          onChangeText={setMensagem}
        />

        <TouchableOpacity style={styles.botao} onPress={handleEnviar}>
          <Text style={styles.textoBotao}>Enviar</Text>
        </TouchableOpacity>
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
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  contatoInfo: {
    marginHorizontal: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 10,
  },
  texto: {
    fontSize: 14,
    color: '#0066cc',
    marginBottom: 5,
  },
  formulario: {
    marginHorizontal: 15,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginBottom: 12,
    color: '#333',
  },
  textarea: {
    textAlignVertical: 'top',
    height: 100,
  },
  botao: {
    backgroundColor: '#0066ff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rodape: {
    paddingVertical: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  rodapeText: {
    fontSize: 14,
    color: '#666',
  },
});
