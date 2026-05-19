# Frontend - pedidos-app

Desenvolvido em Angular para consulta e acompanhamento de pedidos consumindo a API do backend.

## Estrutura

- `pedidos-app/src/app/pedidos`: componente, serviço e modelos de pedidos.
- `pedidos-app/src/environments/environment.ts`: URL base da API.
- `pedidos-app/package.json`: scripts e dependências do Angular.

## Pré-requisitos

- Node.js instalado.
- npm instalado.
- Backend em execução, `http://localhost:5000`.

## Como executar

```bash
cd pedidos-app
npm install
npm start
```

A aplicação fica disponível em `http://localhost:4200`.

## Configuração da API

A URL base fica em `pedidos-app/src/environments/environment.ts`:

```ts
export const environment = {
  apiUrl: 'http://localhost:5000/api'
};
```

Caso o backend suba em outra porta, deverá alterar este arquivo.

