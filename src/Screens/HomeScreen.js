import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Dimensions, Alert, FlatList, Image, ActivityIndicator, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const windowWidth = Dimensions.get('window').width;

export default function HomeScreen({ navigation }) {
  const [personagens, setPersonagens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const DeslogarUser = async() =>{
    try{
      await AsyncStorage.removeItem('UsuarioLogado');
      navigation.replace('Login');
    } catch(error){
      Alert.alert("Erro ao deslogar");
    }
  }

  const carregarPersonagens = async () => {
    try {
      setLoading(true);
      setError(null);
      const resposta = await fetch('https://rickandmortyapi.com/api/character');
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const json = await resposta.json();
      setPersonagens(json.results || []);
    } catch (e) {
      console.error('Erro ao buscar personagens:', e);
      setError('Falha ao carregar personagens');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarPersonagens();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Personagens</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#666" style={{ marginTop: 20 }} />
        ) : error ? (
          <View style={{ marginTop: 16, alignItems: 'center' }}>
            <Text style={{ color: 'red' }}>{error}</Text>
            <View style={{ marginTop: 8 }}>
              <Button title="Tentar novamente" onPress={carregarPersonagens} />
            </View>
          </View>
        ) : (
          <FlatList
            data={personagens}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => navigation.navigate('Detalhes', { character: item })}
                android_ripple={{ color: '#eee' }}
                style={({ pressed }) => [styles.personagemContainer, pressed && { opacity: 0.9 }]}
              >
                <Image source={{ uri: item.image }} style={styles.personagemImagem} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.personagemNome}>{item.name}</Text>
                  <Text style={styles.personagemStatus}>{item.status} | {item.species}</Text>
                </View>
              </Pressable>
            )}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 12 }}
          />
        )}

      <View style={styles.buttonContainer}>
        <Button
          title="Deslogar"
          onPress={DeslogarUser}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0', 
  },
  title: {
    fontSize: 24,
    marginVertical: 16,
    textAlign: 'center',
  },
  personagemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e2e2',
  },
  personagemImagem: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#ddd'
  },
  personagemNome: {
    fontSize: 16,
    fontWeight: '600'
  },
  personagemStatus: {
    marginTop: 4,
    color: '#666'
  },
  buttonContainer: {
    backgroundColor: '#ddd', 
    margin: 10,
    width: windowWidth * 0.5, 
    borderRadius: 5,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
});