import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack >;
    <Stack.Screen name="index" options={{title: "Calculadora de IMC - Aproveite+", headerStyle: {backgroundColor: "green"} }}></Stack.Screen>
    <Stack.Screen name="resultado" options={{title: "Resultado do seu IMC", headerStyle: {backgroundColor: "blue"} }}></Stack.Screen>
    </Stack>
}
