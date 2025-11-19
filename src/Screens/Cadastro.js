import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  Dimensions,
  TextInput,
  Alert, 
  ImageBackground,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const windowWidth = Dimensions.get("window").width;

export default function Cadastro({ navigation }) {
  
  const [Usuario, setUsuario] = useState("");
  const [Email, setEmail] = useState("");
  const [Senha, setSenha] = useState("");
  const [ConfirmarSenha, setConfirmarSenha] = useState("");

  
  const ConfirmarSenha2 = async() => {

    if(Usuario.trim() === ""){
      Alert.alert("O campo Usuario, não pode estar vázio");
      return;
    }
    if(Email.trim() === ""){
      Alert.alert("O email, não pode estar vázio!")
      return;
    }

    if(Senha.trim() === ""){
      Alert.alert("O campo senha não pode estar vázio!");
      return;
    }
   
    if(Senha !== ConfirmarSenha){
    Alert.alert("As senhas não são iguais");
    return;
    }
  
  try{
    await AsyncStorage.setItem('UsuarioLogado', JSON.stringify({
      usuario: Usuario,
      email: Email,
      senha: Senha })
    );
    navigation.navigate("Inicio");
  }
    catch (error){
      Alert.alert("Erro ao salvar os dados")
    }
  };

  

  return (
    <ImageBackground
      source={require("../../assets/Wallpaper.jpg")}
      resizeMode="stretch"
      style={styles.bg}
    >
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nome de Usuario</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu Nome de Usuario"
          keyboardType="default"
          value={Usuario}
          onChangeText={setUsuario}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          keyboardType="email-address"
          value={Email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          keyboardType="visible-password"
          secureTextEntry
          value={Senha}
          onChangeText={setSenha}
        />

        <Text style={styles.label}>Confirme Sua Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha novamente"
          secureTextEntry
          value={ConfirmarSenha}
          onChangeText={setConfirmarSenha}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Cadastrar-Se"
          color="#2ecc71"
          onPress={ConfirmarSenha2}
        />
      </View>

      <Text style={styles.subtitle}>Já tem uma conta?</Text>

      <View style={styles.buttonContainer}>
        <Button title="Login" color="#2ecc71" onPress={() => navigation.navigate("Login")}/>
      </View>
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  subtitle: {
    marginTop: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
  label: {
    color: '#fff',
    marginBottom: 4,
    fontWeight: '600',
  },
  inputContainer: {
    width: windowWidth * 0.8,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 5,
  },
  buttonContainer: {
    backgroundColor: "transparent",
    margin: 5,
    width: windowWidth * 0.5,
    borderRadius: 10,
  },
});