import React, {useEffect, useState} from "react";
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

export default function Login({ navigation }) {


  const [Email, setEmail] = useState("");
  const [Senha, setSenha] = useState("");

  useEffect(() => {
    const verificarLogin = async() => {
      const usuarioLogado = await AsyncStorage.getItem('UsuarioLogado');
      if(usuarioLogado){
        navigation.replace("Inicio");
      }
    };

    verificarLogin();
  }, []);

  const processarLogin = async () => {
    try {
      const DadosSalvos = await AsyncStorage.getItem('UsuarioLogado');
  
      if (!DadosSalvos) {
        Alert.alert("Nenhum usuário cadastrado");
        return;
      }
  
      const {email, senha} = JSON.parse(DadosSalvos);
  
      if (Email === email && Senha === senha) {
        navigation.replace("Inicio");
      } else {
        Alert.alert("Email ou Senha incorretos");
      }
    } catch (error) {
      Alert.alert("Falha ao verificar login");
    }
  };
  

  return (
    <ImageBackground
      source={require("../../assets/Wallpaper.jpg")}
      resizeMode="stretch"
      style={styles.bg}
    >
    <View style={styles.container}>
     

      <View style={styles.inputContainer}>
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
          secureTextEntry
          value={Senha}
          onChangeText={setSenha}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Login"
          color="#2ecc71"
          onPress={processarLogin}
        />
      </View>

      <Text style={styles.cadastro_label}>Não tem login?</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="Cadastro"
          color="#2ecc71"
          onPress={() => navigation.navigate("Cadastro")}
        />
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
    fontSize: 30,
    marginBottom: 20,
    color: "#333333",
    fontWeight: "bold",
  },
  subtitle: {
    marginTop: 10,
    color: "#fff"
  },

  label: {
    color: "#fff",
    marginBottom: 4,
  },

  cadastro_label: {
    color: "#333333",
    marginBottom: 10,
    fontSize: 30,
    fontFamily: "Arial",
    fontWeight: "bold",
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