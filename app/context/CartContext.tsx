import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export interface Produto {
  id: string;
  nome: string;
  preco: number;
}

interface CartContextData {
  cart: Produto[];
  addToCart: (item: Produto) => void;
  totalValue: number;
}

const CartContext = createContext<CartContextData>({} as CartContextData);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Produto[]>([]);

  // Requisito 3: useCallback para otimizar a função [cite: 12]
  const addToCart = useCallback((item: Produto) => {
    setCart((prev) => [...prev, item]);
  }, []);

  // Requisito 4: useMemo para calcular o total [cite: 13]
  const totalValue = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.preco, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, totalValue }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);