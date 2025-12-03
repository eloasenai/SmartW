import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ThemeProvider } from "./src/context/ThemeContext";

import Home from "./src/screens/Home";
import Bateria from "./src/screens/Bateria";
import Recarga from "./src/screens/Recarga";
import Historico from "./src/screens/Historio";
import Mapa from "./src/screens/Mapa";
import Chatbot from "./src/screens/Chatbot";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Bateria" component={Bateria} />
          <Stack.Screen name="Recarga" component={Recarga} />
          <Stack.Screen name="Historico" component={Historico} />
          <Stack.Screen name="Mapa" component={Mapa} />
          <Stack.Screen name="Chatbot" component={Chatbot} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
