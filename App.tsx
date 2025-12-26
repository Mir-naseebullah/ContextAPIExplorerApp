import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useContext } from 'react';

import { ApiProvider } from './contexts/ApiContext';
import { AuthContext, AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

import Login from './screens/login';
import ProductDetails from './screens/product-details';
import Products from './screens/products';

export type RootStackParamList = {
  Login: undefined;
  Products: undefined;
  ProductDetails: { product: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { userToken, isLoadingAuthState } = useContext(AuthContext);

  if (isLoadingAuthState) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userToken ? (
        <>
          <Stack.Screen name="Products" component={Products} />
          <Stack.Screen name="ProductDetails" component={ProductDetails} />
        </>
      ) : (
        <Stack.Screen name="Login" component={Login} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ApiProvider>
        <ThemeProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </ThemeProvider>
      </ApiProvider>
    </AuthProvider>
  );
}
