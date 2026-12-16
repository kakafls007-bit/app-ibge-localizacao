// Exibe os registros guardados no backend (rota GET /registros)
import { useCallback, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarRegistros } from '../services/backend';
import { estilos } from '../styles';

export default function HistoricoScreen() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      setRegistros(await listarRegistros());
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  // Recarrega sempre que a tela é aberta
  useFocusEffect(useCallback(() => { carregar(); }, [carregar]));

  return (
    <View style={estilos.tela}>
      {!!erro && <Text style={estilos.erro}>{erro}</Text>}
      <FlatList
        data={registros}
        keyExtractor={(r) => String(r.id)}
        refreshing={carregando}
        onRefresh={carregar}
        ListEmptyComponent={<Text style={estilos.texto}>Nenhum registro. Salve um na tela inicial.</Text>}
        renderItem={({ item }) => (
          <View style={estilos.cartao}>
            <Text style={estilos.titulo}>{item.municipio} - {item.uf}</Text>
            <Text style={estilos.texto}>
              População ({item.anoPopulacao}): {item.populacao.toLocaleString('pt-BR')}
            </Text>
            <Text style={estilos.texto}>
              Coordenadas: {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}
            </Text>
            <Text style={estilos.texto}>{new Date(item.criadoEm).toLocaleString('pt-BR')}</Text>
          </View>
        )}
      />
    </View>
  );
}
