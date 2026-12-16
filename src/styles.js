// Estilos compartilhados por todas as telas
import { StyleSheet } from 'react-native';

export const cores = { principal: '#0B4F6C', fundo: '#EEF3F5', texto: '#14262E', erro: '#A12A2A' };

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo, padding: 16 },
  cartao: { backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 12 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: cores.texto, marginBottom: 6 },
  texto: { fontSize: 16, color: cores.texto, marginBottom: 4 },
  erro: { color: cores.erro, marginBottom: 12 },
  botao: { backgroundColor: cores.principal, borderRadius: 8, padding: 14, marginBottom: 10 },
  botaoTexto: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  desativado: { opacity: 0.5 },
  campo: { backgroundColor: '#fff', borderRadius: 8, padding: 12, marginBottom: 12 },
});
