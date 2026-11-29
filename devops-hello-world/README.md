# DevOps Hello World

Aplicação simples em Node.js que responde "Hello World!", empacotada com Docker e publicada automaticamente por um pipeline de CI/CD no GitHub Actions.

## Estrutura

```
.
├── app.js
├── test/app.test.js
├── package.json
├── Dockerfile
├── .dockerignore
└── .github/workflows/deploy.yml
```

## Rodando localmente

```bash
npm install
npm start
```

Rodar os testes:

```bash
npm test
```

## Rodando com Docker

```bash
docker build -t devops-hello-world .
docker run -p 3000:3000 devops-hello-world
```

## Pipeline (GitHub Actions)

A cada `push` na branch `main`, o workflow executa:

1. **Testes:** instala o Node.js 22, as dependências e roda `npm test`.
2. **Build e deploy:** se os testes passarem, gera a imagem Docker e publica no GitHub Container Registry (`ghcr.io/<usuario>/<repositorio>`), com as tags `latest` e o SHA do commit.
3. **Smoke test:** baixa a imagem publicada, sobe o container e confirma que a aplicação responde.

Em pull requests, apenas os testes são executados.

Para rodar a imagem publicada:

```bash
docker run -p 3000:3000 ghcr.io/<usuario>/<repositorio>:latest
```
