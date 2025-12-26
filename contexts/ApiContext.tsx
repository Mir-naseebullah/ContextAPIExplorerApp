import axios from 'axios';
import React, { createContext, ReactNode, useEffect, useState } from 'react';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  rating: number;
}

interface ApiContextType {
  products: Product[];
  loading: boolean;
  error: string;
  fetchProducts: () => void;
}

interface Props {
  children: ReactNode;
}

interface ApiResponse {
  products: Product[];
}

export const ApiContext = createContext<ApiContextType>({} as ApiContextType);

export const ApiProvider = ({ children }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get<ApiResponse>('https://dummyjson.com/products');
      setProducts(response.data.products);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ApiContext.Provider value={{ products, loading, error, fetchProducts }}>
      {children}
    </ApiContext.Provider>
  );
};
