// Tela inicial: rastreia a localização, mostra os dados do IBGE e salva no backend
import { useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text, Pressable, ActivityIndicator, Alert } from 'react-native';
import * as Location from 'expo-location';
import { acharMunicipio, buscarPopulacao } from '../services/ibge';
import { salvarRegistro } from '../services/backend';
import { estilos } from '../styles';

function Botao({ titulo, onPress, desativado }) {
  return (
    <Pressable style={[estilos.botao, desativado && estilos.desativado]} onPress={onPress} disabled={desativado}>
      <Text style={estilos.botaoTexto}>{titulo}</Text>
    </Pressable>
  );
}

export default function HomeScreen({ navigation }) {
  const [coords, setCoords] = useState(null);
  const [local, setLocal] = useState(null); // município + população
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const jaBuscou = useRef(false); // evita consultar o IBGE a cada atualização do GPS

  async function identificar(posicao) {
    try {
      setErro('');
      const [endereco] = await Location.reverseGeocodeAsync(posicao);
      const municipio = endereco && (await acharMunicipio(endereco));
      if (!municipio) throw new Error('Município não identificado. Veja a lista de municípios.');
      setLocal({ ...municipio, ...(await buscarPopulacao(municipio.id)) });
    } catch (e) {
      setErro(e.message);
      jaBuscou.current = false; // permite tentar de novo
    }
  }

  useEffect(() => {
    let assinatura;
    let ativo = true;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return setErro('Permita o acesso à localização nas configurações.');

        // Rastreamento contínuo: atualiza quando o usuário se move
        assinatura = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.Balanced, timeInterval: 5000, distanceInterval: 10 },
          ({ coords: c }) => {
            setCoords(c);
            if (!jaBuscou.current) {
              jaBuscou.current = true;
              identificar(c);
            }
          }
        );
        if (!ativo) assinatura.remove();
      } catch {
        setErro('Ligue o GPS e abra o app novamente.');
      }
    })();
    return () => {
      ativo = false;
      assinatura?.remove();
    };
  }, []);

  async function salvar() {
    setSalvando(true);
    try {
      await salvarRegistro({
        latitude: coords.latitude,
        longitude: coords.longitude,
        municipioId: local.id,
        municipio: local.nome,
        uf: local.uf,
        populacao: local.populacao,
        anoPopulacao: local.ano,
      });
      Alert.alert('Registro salvo');
    } catch (e) {
      Alert.alert('Não foi possível salvar', e.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView style={estilos.tela}>
      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Sua localização</Text>
        {coords ? (
          <>
            <Text style={estilos.texto}>Latitude: {coords.latitude.toFixed(5)}</Text>
            <Text style={estilos.texto}>Longitude: {coords.longitude.toFixed(5)}</Text>
          </>
        ) : (
          !erro && <ActivityIndicator />
        )}
      </View>

      {local && (
        <View style={estilos.cartao}>
          <Text style={estilos.titulo}>{local.nome} - {local.uf}</Text>
          <Text style={estilos.texto}>
            População estimada ({local.ano}): {local.populacao.toLocaleString('pt-BR')}
          </Text>
          <Text style={estilos.texto}>Código IBGE: {local.id}</Text>
        </View>
      )}

      {!!erro && <Text style={estilos.erro}>{erro}</Text>}

      <Botao titulo="Atualizar município" onPress={() => identificar(coords)} desativado={!coords} />
      <Botao titulo="Salvar registro" onPress={salvar} desativado={!local || salvando} />
      <Botao titulo="Ver municípios" onPress={() => navigation.navigate('Municipios')} />
      <Botao titulo="Ver histórico" onPress={() => navigation.navigate('Historico')} />
    </ScrollView>
  );
}
