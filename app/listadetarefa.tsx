import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

//**summry**
//link: http://localhost:8081/listadetarefa

// Interface da tarefa
interface Tarefa {
  numerotarefa: number;
  nome: string;
  descricao: string;
  dataVencimento: Date;
}

const Home: React.FC = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const adicionarTarefa = () => {
    const numero = tarefas.length + 1;

    // Cada tarefa vence 2 dias depois da anterior
    const diasExtra = numero * 2;
    const dataVencimento = new Date(Date.now() + diasExtra * 24 * 60 * 60 * 1000);

    const novaTarefa: Tarefa = {
      numerotarefa: numero,
      nome: `Tarefa ${numero}`,
      descricao: `Descrição da tarefa ${numero}`,
      dataVencimento,
    };

    setTarefas([...tarefas, novaTarefa]);
  };

  return (
    <View style={styles.container}>
      {/* Botão centralizado */}
      <TouchableOpacity style={styles.button} onPress={adicionarTarefa}>
        <Text style={styles.buttonText}>Criar Tarefa</Text>
      </TouchableOpacity>

      {/* Lista só aparece se houver tarefas */}
      {tarefas.length > 0 && (
        <View style={styles.listaContainer}>
          <Text style={styles.title}>Tarefas Criadas:</Text>
          <FlatList
            data={tarefas}
            keyExtractor={(item) => item.numerotarefa.toString()}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.itemTitle}>{item.nome}</Text>
                <Text>{item.descricao}</Text>
                <Text>
                  Vencimento: {item.dataVencimento.toLocaleDateString("pt-BR")}
                </Text>
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // centraliza verticalmente
    alignItems: "center", // centraliza horizontalmente
    padding: 20,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    width: "60%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  listaContainer: {
    marginTop: 30,
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    width: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  item: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 6,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
});