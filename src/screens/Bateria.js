import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";

export default function Bateria() {
  const { darkMode } = useTheme();

  const [battery] = useState({
    percent: 72,
    rangeKm: 300,
    charging: false
  });

  const colors = {
    background: darkMode ? "#0A1A2F" : "#F5F5F5",
    card: darkMode ? "#1E3A5F" : "#FFFFFF",
    text: darkMode ? "#FFFFFF" : "#0A1A2F",
    secondary: darkMode ? "#BFD7ED" : "#333",
    charging: battery.charging ? "#4CAF50" : "#E53935",
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          Status da Bateria
        </Text>

        <Text style={[styles.info, { color: colors.text }]}>
          {battery.percent}%
        </Text>

        <View style={styles.barWrapper}>
          <View style={[styles.barFill, { width: `${battery.percent}%` }]} />
        </View>

        <Text style={[styles.label, { color: colors.secondary }]}>
          Autonomia: {battery.rangeKm} km
        </Text>

        <Text style={[styles.status, { color: colors.charging }]}>
          {battery.charging ? "Carregando..." : "Descarregando"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  card: {
    padding: 25,
    borderRadius: 16,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  info: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 10,
  },
  barWrapper: {
    height: 18,
    backgroundColor: "#ccc",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },
  barFill: {
    height: "100%",
    backgroundColor: "#4A90E2",
  },
  label: {
    fontSize: 16,
    marginTop: 5,
  },
  status: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 20,
  },
});
