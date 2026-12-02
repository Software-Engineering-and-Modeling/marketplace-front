# Marketplace Front

Frontend em React + Vite (JavaScript).

## Scripts

```bash
npm install
npm run dev           # servidor de desenvolvimento
npm run build         # build de produção
npm run preview       # serve o build localmente
npm run lint          # oxlint
npm run format        # prettier
npm test              # vitest
```

Por padrão, o catálogo usa produtos de demonstração. Para conectar o backend, copie `.env.example` para `.env`, configure `VITE_API_URL` e defina `VITE_USE_MOCK=false`. As imagens do catálogo de demonstração são ilustrações locais.

## Estrutura

```
src/
├── app/            # App, providers globais e definição de rotas
├── components/
│   ├── layout/     # Layouts (header, shell da aplicação)
│   └── ui/         # Componentes visuais reutilizáveis (Button, ...)
├── config/         # Leitura de variáveis de ambiente
├── features/       # Módulos por domínio (api, hooks, componentes)
│   └── products/
├── lib/            # Cliente HTTP, QueryClient e utilitários
├── pages/          # Páginas ligadas às rotas
├── styles/         # CSS global
└── test/           # Setup dos testes
```

Imports usam o alias `@/` apontando para `src/`.

## Stack

- React 19 + Vite
- React Router (roteamento)
- TanStack Query (dados do servidor)
- CSS Modules
- Vitest + Testing Library
- oxlint + Prettier
