// Comunicação com o nosso backend. O endereço vem do arquivo .env
const URL = process.env.EXPO_PUBLIC_API_URL;

async function chamar(caminho, opcoes) {
  if (!URL) throw new Error('Configure EXPO_PUBLIC_API_URL no arquivo .env');
  const resposta = await fetch(`${URL}${caminho}`, opcoes);
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} no backend`);
  return resposta.json();
}

export const listarRegistros = () => chamar('/registros');

export const salvarRegistro = (registro) =>
  chamar('/registros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registro),
  });
