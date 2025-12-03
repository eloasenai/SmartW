import React from "react";
import { View, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function Mapa() {
  return (
    <View style={styles.container}>
      <WebView
        source={{
          uri: "https://www.google.com/maps/search/posto+de+recarga+carro+elétrico/",
        }}
        style={{ flex: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
