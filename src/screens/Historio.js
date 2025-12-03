import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function Historico() {
  const { darkMode } = useTheme();

  const dados = [
    { data: "10/10/2025", local: "Shopping Jaú", kwh: 20 },
    { data: "03/10/2025", local: "Shell Rápido", kwh: 32 }
  ];

  const colors = {
    background: darkMode ? "#0A1A2F" : "#F5F5F5",
    card: darkMode ? "#1E3A5F" : "#FFFFFF",
    text: darkMode ? "#FFFFFF" : "#0A1A2F",
    secondary: darkMode ? "#BFD7ED" : "#333",
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Histórico de Recargas
      </Text>

      {dados.map((item, index) => (
        <View key={index} style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardText, { color: colors.text }]}>
            {item.data}
          </Text>
          <Text style={[styles.cardSub, { color: colors.secondary }]}>
            {item.local}
          </Text>
          <Text style={[styles.cardKwh, { color: colors.text }]}>
            {item.kwh} kWh
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderRadius: 14,
    elevation: 4,
    marginBottom: 15,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
  },
  cardSub: {
    fontSize: 14,
    marginTop: 4,
  },
  cardKwh: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
});
