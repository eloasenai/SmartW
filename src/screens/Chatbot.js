import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function Chatbot() {
  const { darkMode } = useTheme();

  const [mensagem, setMensagem] = useState("");
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(false);

  async function enviar() {
    if (!mensagem.trim()) return;

    const textoUsuario = mensagem.trim();

    // Adiciona mensagem do usuário
    setHistorico((prev) => [...prev, { de: "usuário", texto: textoUsuario }]);
    setMensagem("");
    setCarregando(true);

    try {
      // Importante: 10.0.2.2 = localhost para Android
      const respostaApi = await fetch(
        "http://10.0.2.2:7150/api/ChatbotRequests",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pergunta: textoUsuario }),
        }
      );

      const dados = await respostaApi.json();

      // Resposta do servidor: dados.resposta
      setHistorico((prev) => [
        ...prev,
        {
          de: "bot",
          texto: dados.resposta ?? "O servidor não enviou uma resposta.",
        },
      ]);
    } catch (error) {
      setHistorico((prev) => [
        ...prev,
        { de: "bot", texto: "Erro: não foi possível conectar ao servidor." },
      ]);
    }

    setCarregando(false);
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: darkMode ? "#111" : "#fff",
        padding: 20,
      }}
    >
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {historico.map((msg, i) => (
          <View
            key={i}
            style={{
              marginBottom: 12,
              alignSelf: msg.de === "usuário" ? "flex-end" : "flex-start",
              backgroundColor: msg.de === "usuário"
                ? (darkMode ? "#444" : "#ddd")
                : (darkMode ? "#0f0" : "#080"),
              padding: 10,
              borderRadius: 8,
              maxWidth: "80%",
            }}
          >
            <Text
              style={{
                color: msg.de === "usuário"
                  ? (darkMode ? "#fff" : "#000")
                  : "#fff",
                fontWeight: "bold",
              }}
            >
              {msg.de === "bot" ? "Bot" : "Você"}
            </Text>

            <Text
              style={{
                color: msg.de === "usuário"
                  ? (darkMode ? "#fff" : "#000")
                  : "#fff",
              }}
            >
              {msg.texto}
            </Text>
          </View>
        ))}

        {carregando && (
          <ActivityIndicator
            size="small"
            color={darkMode ? "#0f0" : "#080"}
            style={{ marginVertical: 10 }}
          />
        )}
      </ScrollView>

      {/* Input e botão */}
      <View style={{ flexDirection: "row", marginTop: 10 }}>
        <TextInput
          placeholder="Digite sua pergunta..."
          placeholderTextColor={darkMode ? "#666" : "#999"}
          value={mensagem}
          onChangeText={setMensagem}
          style={{
            flex: 1,
            padding: 12,
            borderWidth: 1,
            borderColor: darkMode ? "#444" : "#ccc",
            borderRadius: 8,
            color: darkMode ? "#fff" : "#000",
          }}
        />

        <TouchableOpacity
          onPress={enviar}
          style={{
            backgroundColor: darkMode ? "#333" : "#ddd",
            marginLeft: 10,
            padding: 12,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: darkMode ? "#fff" : "#000" }}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
