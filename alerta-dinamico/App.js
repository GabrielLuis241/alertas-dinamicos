import * as React from "react";
import { View, Alert, StyleSheet } from "react-native";
import { Provider as PaperProvider, Button, Text, Card } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function App() {
  const exibirAlerta = (tipo) => {
    console.log(`🟢 Tipo de alerta exibido: ${tipo}`);

    switch (tipo) {
      case 1:
        Alert.alert(
          "Alerta Simples",
          "Este é um alerta com apenas um botão.",
          [{ text: "OK" }]
        );
        break;

      case 2:
        Alert.alert(
          "Confirmação",
          "Deseja realmente continuar?",
          [
            { text: "Cancelar", style: "cancel" },
            { text: "Sim", onPress: () => console.log("Usuário confirmou!") },
          ]
        );
        break;

      case 3:
        Alert.alert(
          "Escolha uma opção",
          "Selecione o que deseja fazer:",
          [
            { text: "Opção 1", onPress: () => console.log("Escolheu 1") },
            { text: "Opção 2", onPress: () => console.log("Escolheu 2") },
            { text: "Opção 3", onPress: () => console.log("Escolheu 3") },
          ]
        );
        break;

      default:
        console.log("Tipo inválido!");
        break;
    }
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.titulo}>💬 Alertas Dinâmicos</Text>
            <Text style={styles.subtitulo}>
              Escolha o tipo de alerta que deseja exibir:
            </Text>

            <View style={styles.botoes}>
              <Button
                mode="contained"
                icon={() => <MaterialCommunityIcons name="alert-circle-outline" size={20} color="white" />}
                buttonColor="#4caf50"
                onPress={() => exibirAlerta(1)}
              >
                Alerta Simples
              </Button>

              <Button
                mode="contained"
                icon={() => <MaterialCommunityIcons name="help-circle-outline" size={20} color="white" />}
                buttonColor="#2196f3"
                onPress={() => exibirAlerta(2)}
              >
                Confirmação
              </Button>

              <Button
                mode="contained"
                icon={() => <MaterialCommunityIcons name="format-list-bulleted" size={20} color="white" />}
                buttonColor="#ff9800"
                onPress={() => exibirAlerta(3)}
              >
                3 Opções
              </Button>
            </View>
          </Card.Content>
        </Card>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  card: {
    width: "100%",
    borderRadius: 16,
    elevation: 4,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
  botoes: {
    gap: 15,
  },
});
