import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, Button, ScrollView, ActivityIndicator } from 'react-native';

const windowWidth = Dimensions.get('window').width;

export default function Detalhes({ route, navigation }) {
  const passedCharacter = route?.params?.character;
  const id = route?.params?.id ?? passedCharacter?.id;

  const [personagem, setPersonagem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchDetalhes() {
      if (!id) {
        setError('Nenhum ID de personagem informado.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const resp = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const json = await resp.json();
        if (isMounted) setPersonagem(json);
      } catch (e) {
        if (isMounted) setError('Falha ao carregar detalhes');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchDetalhes();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (!id) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Detalhes</Text>
        <Text style={{ color: '#fff' }}>Nenhum personagem informado.</Text>
        <View style={{ marginTop: 12 }}>
          <Button title="Voltar" onPress={() => navigation.goBack()} />
        </View>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={{ marginTop: 8, color: '#fff' }}>Carregando detalhes...</Text>
      </View>
    );
  }

  if (error || !personagem) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Detalhes</Text>
        <Text style={{ color: 'red' }}>{error || 'Não foi possível carregar'}</Text>
        <View style={{ marginTop: 12 }}>
          <Button title="Tentar novamente" onPress={() => navigation.replace('Detalhes', { id })} />
        </View>
        <View style={{ marginTop: 8 }}>
          <Button title="Voltar" onPress={() => navigation.goBack()} />
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: '#153618ff' }} contentContainerStyle={styles.container}>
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
        <Button color="#2ecc71" title="Voltar" onPress={() => navigation.goBack()} />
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
    backgroundColor: '#1aa130ff',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
    color: '#fff',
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
    color: '#fff',
  },
  meta: {
    fontSize: 14,
    color: '#dbeee6',
    marginTop: 4,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#125eb4ff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e2e2e2',
  },
  label: {
    fontSize: 12,
    color: '#ffffffff',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
});
