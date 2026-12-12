# Atelier

Assistente de IA especializado em moda que ajuda você a escolher o que vestir — para um evento ou para o dia a dia — com base nas suas cores, no estilo que você quer transmitir e em como você quer se sentir.

> Demo: [atelier-38f6.onrender.com](https://atelier-38f6.onrender.com) · Backend: [github.com/LuizGabrielSS/create_look_backend](https://github.com/LuizGabrielSS/create_look_backend)

## Como funciona

1. **Conte o contexto** — ocasião, estilo, cores favoritas, cores a evitar, nível de formalidade e peças que você já tem no guarda-roupa.
2. **Receba sugestões** — a IA atua como um stylist pessoal e monta looks completos: peças, calçado, acessórios, paleta de cores e o motivo de cada escolha.
3. **Veja o look** — abra os detalhes de uma sugestão e gere uma imagem do look para visualizar o resultado antes de vestir.

## Telas

| Rota | Tela |
|---|---|
| `/` | Formulário de preferências (ocasião, estilo, cores, formalidade, peças possuídas) |
| `/suggestions` | Lista de looks recomendados pela IA |
| `/detail` | Detalhes do look, com geração de imagem |

## Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS 4** para estilização
- **React Router** para navegação entre telas
- **Motion** para animações e **Lucide** para ícones
- **Axios** para comunicação com a API

## Como rodar

### Pré-requisitos

- Node.js 18+

### Instalação e execução

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

### Build de produção

```bash
npm run build
npm run preview
```

## API

O frontend consome a API do Atelier (Flask + modelos de IA via Hugging Face), hospedada no Render:

- `GET /healthy` — verifica se a API está no ar (o app mostra o status de conexão na tela inicial)
- `POST /analize` — envia as preferências e recebe os looks recomendados
- `POST /look` — envia a descrição de um look e recebe a imagem gerada

A URL base fica em `src/services/api.ts`. Para apontar para um backend local, altere `API_BASE_URL` para `http://localhost:3000`.

## Estrutura do projeto

```
src/
├── pages/        # HomeScreen, SuggestionsScreen, DetailScreen
├── components/   # Layout e componentes compartilhados
├── services/     # Cliente da API (api.ts) e tipos dos looks
├── context.tsx   # Estado global (looks gerados, status da API)
└── lib/          # Utilitários
```

## Autor

**Luiz Gabriel Da Silva Samuel** — [GitHub](https://github.com/LuizGabrielSS) · [LinkedIn](https://www.linkedin.com/in/luiz-gabriel-da-silva-samuel)
