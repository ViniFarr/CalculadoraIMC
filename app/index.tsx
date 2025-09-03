import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";


export default function Index() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState('');
  const [resultadofinal, setResultadofinal] = useState('');
  
  function calcular(altura: any, peso: any) {
    const alturanu = parseFloat(altura);
    const pesonu = parseFloat(peso)

    if(!pesonu || !alturanu){
      setResultado("Complete todos os campos")
      return;
    }
    else if(pesonu <= 0 || alturanu <= 0){
      setResultado("Digite valore acima de 0")
      return; 
    }
    else{
      const imc = pesonu / (alturanu * alturanu);
      const resultado =(`O valor do IMC é: ${imc.toFixed(2)}`);
      setResultadofinal(resultado)
    }  
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View style={styles.tituloconteiner}>
      <Text style={styles.titulo}>Calcule seu IMC</Text>
      <Text style={styles.titulo}>Aqui no Aproveite+</Text>
      <View style={styles.perguntaconteiner}>
      <Text style={styles.perguntatitulo}>Altura: </Text>
      <TextInput onChangeText={setAltura}value={altura} style={styles.styleinput} placeholder="ALTURA EM METROS"></TextInput>
      <Text style={styles.perguntatitulo}>Peso: </Text>
      <TextInput onChangeText={setPeso} value={peso} style={styles.styleinput} placeholder="PESO EM KG"></TextInput>
      </View>
      <Pressable style={styles.botaocalcula} onPress={() => router.push({
         pathname: "/resultado",
         params: { result : resultado }
      })
      }>
        <Text style={styles.textodobotao}>Calcular</Text>
      </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  titulo:{
    fontSize: 20,
    fontWeight: "bold"
  },
  tituloconteiner:{
    flex: 1,
    alignItems: "center",
    margin: 30
  },
  styleinput:{
    borderColor: "green",
    borderWidth: 1.4,
    borderRadius: 3,
    width:350,

  },
  perguntaconteiner:{
    margin: 30,
  },
  perguntatitulo:{
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 10
  },
  botaocalcula:{
    backgroundColor: "green",
    width: 100,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.4,
    borderRadius: 5,
  },
  textodobotao:{
    color: "white"
  }
})


