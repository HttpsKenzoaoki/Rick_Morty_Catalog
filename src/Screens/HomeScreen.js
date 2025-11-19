import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Dimensions, Alert, FlatList, Image, ActivityIndicator, Pressable, ImageBackground } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const windowWidth = Dimensions.get('window').width;

export default function HomeScreen({ navigation }) {
  const [personagens, setPersonagens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nextUrl, setNextUrl] = useState(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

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
      setNextUrl(json.info?.next || null);
    } catch (e) {
      console.error('Erro ao buscar personagens:', e);
      setError('Falha ao carregar personagens');
    } finally {
      setLoading(false);
    }
  };

  const carregarMais = async () => {
    if (!nextUrl || isFetchingMore || loading) return;
    try {
      setIsFetchingMore(true);
      const resposta = await fetch(nextUrl);
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const json = await resposta.json();
      setPersonagens(prev => [...prev, ...(json.results || [])]);
      setNextUrl(json.info?.next || null);
    } catch (e) {
      console.error('Erro ao carregar mais personagens:', e);
    } finally {
      setIsFetchingMore(false);
    }
  };

  useEffect(() => {
    carregarPersonagens();
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/Wallpaper.jpg')}
      resizeMode="stretch"
      style={{ flex: 1 }}
    >
    <View style={styles.container}>
      <Text style={styles.title}>Personagens</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#666" style={{ marginTop: 20 }} />
        ) : error ? (
          <View style={{ marginTop: 16, alignItems: 'center' }}>
            <Text style={{ color: 'red' }}>{error}</Text>
            <View style={{ marginTop: 8 }}>
              <Button title="Tentar novamente" color="#2ecc71" onPress={carregarPersonagens} />
            </View>
          </View>
        ) : (
          <FlatList
            data={personagens}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => navigation.navigate('Detalhes', { id: item.id })}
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
            onEndReached={carregarMais}
            onEndReachedThreshold={0.4}
            ListFooterComponent={isFetchingMore ? (
              <View style={{ paddingVertical: 16 }}>
                <ActivityIndicator color="#666" />
              </View>
            ) : null}
          />
        )}

      <View style={styles.buttonContainer}>
        <Button
          title="Deslogar"
          color="#2ecc71"
          onPress={DeslogarUser}
        />
      </View>
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent', 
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
    backgroundColor: 'transparent', 
    margin: 10,
    width: windowWidth * 0.5, 
    borderRadius: 5,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
});