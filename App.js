import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import CadastroScreen from './screens/CadastroScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import AvaliacoesScreen from './screens/AvaliacoesScreen';
import PublicacaoScreen from './screens/PublicacaoScreen';
import BuscaScreen from './screens/BuscaScreen';
import PerfilScreen from './screens/PerfilScreen';
import ConfiguracoesScreen from './screens/ConfiguracoesScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Cadastro" component={CadastroScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Avaliacoes" component={AvaliacoesScreen} />
          <Stack.Screen name="Publicacao" component={PublicacaoScreen} />
          <Stack.Screen name="Busca" component={BuscaScreen} />
          <Stack.Screen name="Perfil" component={PerfilScreen} />
          <Stack.Screen name="Configuracoes" component={ConfiguracoesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}