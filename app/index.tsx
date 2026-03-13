import { Link, useNavigation } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

export default function Index() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Button
        title="Ir para Calculadora"
        onPress={() => navigation.navigate("calculadora")}
      />
      
      <View style={{ marginTop: 20 }}>
        <Link href="/calculadora" style={styles.link}>
          Ir para Calculadora
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#f5f5f5'
  },
  link: {
    color: 'blue',
    fontSize: 18,
    textDecorationLine: 'underline'
  }
});