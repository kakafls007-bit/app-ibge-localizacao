// Ponto de entrada: configura a navegação entre as três telas
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import MunicipiosScreen from './src/screens/MunicipiosScreen';
import HistoricoScreen from './src/screens/HistoricoScreen';
import { cores } from './src/styles';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerStyle: { backgroundColor: cores.principal }, headerTintColor: '#fff' }}
      >
        <Stack.Screen name="Inicio" component={HomeScreen} options={{ title: 'Onde estou' }} />
        <Stack.Screen name="Municipios" component={MunicipiosScreen} options={{ title: 'Municípios' }} />
        <Stack.Screen name="Historico" component={HistoricoScreen} options={{ title: 'Histórico' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
