import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable, Alert } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [cidade, setCidade] = useState("");
  const [clima, setClima] = useState(null);

  const API_KEY = "798768efc2fde5812316d5a99ebf28c2";

  async function buscarClima() {

    if (!cidade) {
      Alert.alert("Erro", "Digite o nome de uma cidade");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${API_KEY}&units=metric&lang=pt_br`
      );

      if (!response.ok) {
        throw new Error("Cidade não encontrada");
      }

      const data = await response.json();
      setClima(data);

    } catch (error) {
      Alert.alert("Erro", error.message);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Consulta de Clima</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a cidade"
        value={cidade}
        onChangeText={setCidade}
      />

      <Pressable style={styles.botao} onPress={buscarClima}>
        <Text style={styles.textoBotao}>Buscar</Text>
      </Pressable>

      {clima && (
        <View style={styles.resultado}>
          <Text style={styles.cidade}>{clima.name}</Text>
          <Text>🌡 Temperatura: {clima.main.temp} °C</Text>
          <Text>🤒 Sensação: {clima.main.feels_like} °C</Text>
          <Text>☁ Clima: {clima.weather[0].description}</Text>
          <Text>💧 Umidade: {clima.main.humidity}%</Text>
          <Text>💨 Vento: {clima.wind.speed} m/s</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },

  titulo: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 'bold'
  },

  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },

  botao: {
    backgroundColor: '#38bdf8',
    padding: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },

  resultado: {
    backgroundColor: '#afa2a2',
    padding: 15,
    borderRadius: 10,
    width: '100%'
  },

  cidade: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 10,
    fontWeight: 'bold'
  }
});