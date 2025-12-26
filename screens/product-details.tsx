import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Button, Image, ScrollView, StyleSheet, Text } from 'react-native';
import { RootStackParamList } from '../App';

type ProductDetailsProps = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

const ProductDetails = ({ navigation, route }: ProductDetailsProps) => {
  const { product } = route.params;

  if (!product) {
    return <Text>Product not found</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.rating}>Rating: {product.rating}</Text>
      <Text style={styles.description}>{product.description}</Text>
      <Button title="Back" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  image: { width: '100%', height: 200, marginBottom: 10, borderRadius: 5 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  price: { fontSize: 20, marginBottom: 5 },
  rating: { marginBottom: 10 },
  description: { fontSize: 16, marginBottom: 20 },
});

export default ProductDetails;
