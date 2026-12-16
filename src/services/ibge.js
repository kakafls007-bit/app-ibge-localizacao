// Integração com as APIs públicas do IBGE (Localidades e Agregados)
const BASE = 'https://servicodados.ibge.gov.br/api';

async function buscar(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} na API do IBGE`);
  return resposta.json();
}

// Remove acentos e maiúsculas para comparar o nome do GPS com o do IBGE
export const normalizar = (t) =>
  (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const listarEstados = () => buscar(`${BASE}/v1/localidades/estados?orderBy=nome`);

export const listarMunicipios = (uf) =>
  buscar(`${BASE}/v1/localidades/estados/${uf}/municipios?orderBy=nome`);

// Agregado 6579, variável 9324: população residente estimada (período mais recente)
export async function buscarPopulacao(idMunicipio) {
  const dados = await buscar(
    `${BASE}/v3/agregados/6579/periodos/-1/variaveis/9324?localidades=N6[${idMunicipio}]`
  );
  const serie = dados[0]?.resultados[0]?.series[0]?.serie;
  if (!serie) throw new Error('População não disponível para este município');
  const [ano, valor] = Object.entries(serie)[0];
  return { ano, populacao: Number(valor) };
}

// Descobre o município do IBGE a partir do endereço devolvido pelo GPS
export async function acharMunicipio(endereco) {
  const estados = await listarEstados();
  const regiao = normalizar(endereco.region);
  const estado = estados.find(
    (e) => normalizar(e.nome) === regiao || normalizar(e.sigla) === regiao
  );
  if (!estado) return null;

  const municipios = await listarMunicipios(estado.sigla);
  // No Android a cidade pode vir em "city" ou em "subregion"
  const nomes = [endereco.city, endereco.subregion, endereco.district].map(normalizar);
  for (const nome of nomes) {
    const achado = municipios.find((m) => normalizar(m.nome) === nome);
    if (achado) return { id: achado.id, nome: achado.nome, uf: estado.sigla };
  }
  return null;
}
