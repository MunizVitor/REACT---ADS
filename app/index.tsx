import { Link } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from './context/CartContext';

export const produtos = [
  { id: '1', nome: 'Notebook', preco: 3000 },
  { id: '2', nome: 'Mouse', preco: 100 },
  { id: '3', nome: 'Teclado', preco: 200 },
  { id: '4', nome: 'Monitor', preco: 650 },
];

export default function Home() {
  const { totalValue, cart } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Carrinho: {cart.length} itens | Total: R$ {totalValue}</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          
          <Link href={`/produto/${item.id}`} asChild>
            <TouchableOpacity style={styles.card}>
              <Text>{item.nome} - R$ {item.preco}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  header: { fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 15, backgroundColor: '#44ff00', marginBottom: 10, borderRadius: 8 }
});