import React from 'react';
import { View, Text, StyleSheet, SectionList, ScrollView, Image } from 'react-native';

const data = [
  {
    title: 'Acadêmicos',
    data: [
      {
        id: 1,
        curso: 'Engenharia Eletrônica',
        instituicao: 'UTFPR (Graduação)',
        data: '10/03/2000',
      },
      {
        id: 2,
        curso: 'Administração de TI',
        instituicao: 'FAE Business School (Especialização)',
        data: '30/04/2005',
      },
      {
        id: 3,
        curso: 'Educação e Novas Tecnologias',
        instituicao: 'UNINTER (Mestrado)',
        data: '11/06/2016',
      },
    ],
  },
  {
    title: 'Projetos Web',
    data: [
      { id: 4, projeto: 'Projeto Web 1' },
      { id: 5, projeto: 'Projeto Web 2' },
    ],
  },
];

export default function Portfolio() {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemTitulo}>{item.curso || item.projeto}</Text>
      {item.instituicao && (
        <>
          <Text style={styles.itemTexto}>- {item.instituicao}</Text>
          <Text style={styles.itemTexto}>- {item.data}</Text>
        </>
      )}
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Portfólio</Text>
      <SectionList
        sections={data}
        keyExtractor={(item, index) => item.id + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.rodape}>
        <Text style={styles.rodapeText}>HENRIQUE BARRETO SILVA 29/05/2026</Text>
      </View>
    </View>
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
    marginBottom: 10,
  },
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003366',
    marginTop: 15,
    marginBottom: 10,
  },
  item: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0066ff',
  },
  itemTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  itemTexto: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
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
