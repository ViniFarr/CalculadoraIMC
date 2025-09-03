import { useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const [altura, setAltura] = useState();
  function calcular() {

  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}>
        <Text>SEGUNDA PAGINA</Text>
    </View>
    )
}