import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function Recarga() {
  const { darkMode } = useTheme();

  const colors = {
    background: darkMode ? "#0A1A2F" : "#F5F5F5",
    card: darkMode ? "#1E3A5F" : "#FFFFFF",
    text: darkMode ? "#FFFFFF" : "#0A1A2F",
    secondary: darkMode ? "#BFD7ED" : "#333",
  };

  const estacoes = [
    { nome: "Shopping Jaú Center", potencia: "11 kW" },
    { nome: "Posto Shell", potencia: "22 kW" },
    { nome: "FastCharge", potencia: "50 kW" }
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Estações de Recarga
      </Text>

      {estacoes.map((e, index) => (
        <View key={index} style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            {e.nome}
          </Text>
          <Text style={[styles.cardSubtitle, { color: colors.secondary }]}>
            {e.potencia}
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
    padding: 18,
    borderRadius: 14,
    elevation: 4,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  cardSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
});
