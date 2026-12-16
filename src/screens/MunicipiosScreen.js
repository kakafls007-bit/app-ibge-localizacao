// Consulta manual: digite a UF, filtre e toque em um município para ver a população
import { useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable, Alert, ActivityIndicator } from 'react-native';
import { listarMunicipios, buscarPopulacao, normalizar } from '../services/ibge';
import { estilos } from '../styles';

export default function MunicipiosScreen() {
  const [municipios, setMunicipios] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function carregar(uf) {
    if (uf.length !== 2) return setMunicipios([]);
    setCarregando(true);
    try {
      setMunicipios(await listarMunicipios(uf.toUpperCase()));
    } catch (e) {
      Alert.alert('Erro', e.message);
    } finally {
      setCarregando(false);
    }
  }

  async function detalhar(m) {
    try {
      const { ano, populacao } = await buscarPopulacao(m.id);
      Alert.alert(m.nome, `População estimada (${ano}): ${populacao.toLocaleString('pt-BR')}`);
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  }

  const filtrados = municipios.filter((m) => normalizar(m.nome).includes(normalizar(filtro)));

  return (
    <View style={estilos.tela}>
      <TextInput style={estilos.campo} placeholder="UF (ex.: PE)" maxLength={2}
        autoCapitalize="characters" onChangeText={carregar} />
      <TextInput style={estilos.campo} placeholder="Filtrar por nome" onChangeText={setFiltro} />
      {carregando && <ActivityIndicator />}
      <FlatList
        data={filtrados}
        keyExtractor={(m) => String(m.id)}
        renderItem={({ item }) => (
          <Pressable style={estilos.cartao} onPress={() => detalhar(item)}>
            <Text style={estilos.texto}>{item.nome}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
