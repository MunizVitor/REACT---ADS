import { useLocalSearchParams } from 'expo-router'; // Requisito 2 [cite: 11]
import { useRef } from 'react'; // Requisito 5 [cite: 14]
import { Button, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../context/CartContext';
import { produtos } from '../index';

export default function Detalhe() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();
  const renderCount = useRef(0); // Exemplo de useRef [cite: 14]

  const produto = produtos.find(produto => produto.id === id);

  if (!produto) return <Text>Produto não encontrado!</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{produto.nome}</Text>
      <Text style={styles.price}>Preço: R$ {produto.preco}</Text>
      <Button title="Adicionar ao Carrinho" onPress={() => addToCart(produto)} />
      <Text style={styles.footer}>Itens adicionados no carrinho: {++renderCount.current}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
  price: { fontSize: 20, marginVertical: 10 },
  footer: { marginTop: 20, fontSize: 10, color: 'gray' }
});