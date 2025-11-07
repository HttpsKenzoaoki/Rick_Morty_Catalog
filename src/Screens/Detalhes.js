import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions, Button, ScrollView } from 'react-native';

const windowWidth = Dimensions.get('window').width;

export default function Detalhes({ route, navigation }) {
  const personagem = route?.params?.character;

  if (!personagem) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Detalhes</Text>
        <Text>Nenhum personagem informado.</Text>
        <View style={{ marginTop: 12 }}>
          <Button title="Voltar" onPress={() => navigation.goBack()} />
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: personagem.image }} style={styles.image} />
      <Text style={styles.name}>{personagem.name}</Text>
      <Text style={styles.meta}>{personagem.status} • {personagem.species}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Gênero</Text>
        <Text style={styles.value}>{personagem.gender || '-'}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Origem</Text>
        <Text style={styles.value}>{personagem.origin?.name || '-'}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Localização</Text>
        <Text style={styles.value}>{personagem.location?.name || '-'}</Text>
      </View>

      <View style={{ marginTop: 16, width: windowWidth * 0.6 }}>
        <Button title="Voltar" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
  },
  image: {
    width: windowWidth * 0.8,
    height: windowWidth * 0.8,
    borderRadius: 12,
    backgroundColor: '#ddd',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 12,
    textAlign: 'center',
  },
  meta: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e2e2e2',
  },
  label: {
    fontSize: 12,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
});
