import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  Image, 
  RefreshControl, 
  StyleSheet, 
  TouchableOpacity, 
  Button 
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import Loader from '../components/Loader';
import { ApiContext, Product } from '../contexts/ApiContext';
import { useAuth } from '../contexts/AuthContext';

type ProductsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Products'>;

type Props = {
  navigation: ProductsScreenNavigationProp;
};

const Products = ({ navigation }: Props) => {
  const api = useContext(ApiContext);
  const { logout, loading: authLoading } = useAuth(); // 🔑 Auth context
  const [search, setSearch] = useState('');

  if (!api) return null;

  const { products, loading: productsLoading, error, fetchProducts } = api;

  const filteredProducts = products.filter((p: Product) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (productsLoading || authLoading) return <Loader />;

  if (error) {
    return <Text style={styles.errorText}>{error}</Text>;
  }

  return (
    <View style={styles.container}>
      {/* Logout button */}
      <View style={styles.logoutContainer}>
        <Button title="Logout" color="#d9534f" onPress={logout} />
      </View>

      {/* Search input */}
      <TextInput
        style={styles.search}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Products list */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={productsLoading} onRefresh={fetchProducts} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('ProductDetails', { product: item })
            }
          >
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.cardContent}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>${item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products found.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  logoutContainer: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: 80,
    height: 80,
  },
  cardContent: {
    flex: 1,
    paddingLeft: 10,
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  price: {
    marginTop: 4,
    color: '#555',
  },
  errorText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'red',
    fontSize: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#555',
  },
});

export default Products;
