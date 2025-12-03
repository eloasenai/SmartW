import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function Home({ navigation }) {
  const { darkMode, toggleTheme } = useTheme();

  const colors = {
    background: darkMode ? "#0A1A2F" : "#F5F5F5",
    card: darkMode ? "#1E3A5F" : "#FFFFFF",
    text: darkMode ? "#FFFFFF" : "#0A1A2F",
    button: darkMode ? "#4A90E2" : "#1E3A5F",
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Menu Principal
      </Text>

      <View style={styles.wrapper}>
        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("Bateria")}
        >
          <Text style={[styles.cardText, { color: colors.text }]}>
            Status da Bateria
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("Recarga")}
        >
          <Text style={[styles.cardText, { color: colors.text }]}>
            Locais de Recarga
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("Historico")}
        >
          <Text style={[styles.cardText, { color: colors.text }]}>
            Histórico
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("Mapa")}
        >
          <Text style={[styles.cardText, { color: colors.text }]}>
            Mapa
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("Chatbot")}
        >
          <Text style={[styles.cardText, { color: colors.text }]}>
            Chatbot
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: colors.button }]}
          onPress={toggleTheme}
        >
          <Text style={{ color: "#fff", fontSize: 16 }}>Trocar Tema</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
  },
  wrapper: {
    width: "100%",
    gap: 15,
  },
  card: {
    padding: 20,
    borderRadius: 12,
    elevation: 4,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
  },
  themeButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
});
