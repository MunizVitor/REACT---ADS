import { useNavigation } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Calculadora() {
  const navigation = useNavigation();
  const [display, setDisplay] = useState("0");
  const [currentValue, setCurrentValue] = useState("");
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState("");

  const handleNumber = (num: string) => {
    if (display === "0") {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op: any) => {
    setOperator(op);
    setPreviousValue(display);
    setDisplay("0");
  };

  const calculate = () => {
    const prev = parseFloat(previousValue);
    const current = parseFloat(display);
    let result = 0;

    if (operator === "+") result = prev + current;
    if (operator === "-") result = prev - current;
    if (operator === "*") result = prev * current;
    if (operator === "/") result = prev / current;

    setDisplay(result.toString());
    setOperator(null);
  };

  const clear = () => {
    setDisplay("0");
    setOperator(null);
    setPreviousValue("");
  };

  const Botao = ({ label, onPress, color = "#333" }: any) => (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: color }]} 
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Botão para Voltar */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("index")}>
        <Text style={{ color: 'white' }}>← Voltar para Home</Text>
      </TouchableOpacity>
      <Button
        title="Ir para Calculadora"
        onPress={() => navigation.navigate("index")}
      />

      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      <View style={styles.row}>
        <Botao label="C" color="#ff3b30" onPress={clear} />
        <Botao label="/" color="#ff9500" onPress={() => handleOperator("/")} />
      </View>

      <View style={styles.row}>
        <Botao label="7" onPress={() => handleNumber("7")} />
        <Botao label="8" onPress={() => handleNumber("8")} />
        <Botao label="9" onPress={() => handleNumber("9")} />
        <Botao label="*" color="#ff9500" onPress={() => handleOperator("*")} />
      </View>

      <View style={styles.row}>
        <Botao label="4" onPress={() => handleNumber("4")} />
        <Botao label="5" onPress={() => handleNumber("5")} />
        <Botao label="6" onPress={() => handleNumber("6")} />
        <Botao label="-" color="#ff9500" onPress={() => handleOperator("-")} />
      </View>

      <View style={styles.row}>
        <Botao label="1" onPress={() => handleNumber("1")} />
        <Botao label="2" onPress={() => handleNumber("2")} />
        <Botao label="3" onPress={() => handleNumber("3")} />
        <Botao label="+" color="#ff9500" onPress={() => handleOperator("+")} />
      </View>

      <View style={styles.row}>
        <Botao label="0" onPress={() => handleNumber("0")} />
        <Botao label="=" color="#4cd964" onPress={calculate} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", justifyContent: "flex-end", paddingBottom: 40 },
  displayContainer: { padding: 20, alignItems: "flex-end" },
  displayText: { color: "#fff", fontSize: 60 },
  row: { flexDirection: "row", justifyContent: "space-around", marginBottom: 10 },
  button: { width: 80, height: 80, borderRadius: 40, justifyContent: "center", alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 30, fontWeight: "bold" },
  backButton: { position: 'absolute', top: 50, left: 20, padding: 10, backgroundColor: '#555', borderRadius: 5 }
});