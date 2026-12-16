# App IBGE + Localização

App React Native (Expo) que identifica o município do usuário pelo GPS, mostra a população estimada (IBGE) e salva o registro em um backend próprio.

## Por que estas APIs
As APIs de Localidades e Agregados do IBGE são públicas, não exigem chave e usam o código oficial do município, o que permite ligar a localização do usuário a um dado real.

## Estrutura
- `App.js`: navegação (React Navigation)
- `src/screens`: Início, Municípios e Histórico
- `src/services`: chamadas ao IBGE e ao backend

## Como executar
1. `npm install`
2. Copie `.env.example` para `.env` e troque `SEU_IP` pelo IP do computador que roda o backend
3. `npx expo start` e abra no Expo Go (celular e computador na mesma rede Wi-Fi)

Backend: repositório `backend-ibge-localizacao`.
