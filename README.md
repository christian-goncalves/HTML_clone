# Implant Leads

Landing page em Next.js para captacao de pacientes qualificados de implante, com CTA direto para WhatsApp.

## Requisitos

- Node.js compatível com Next.js 16
- npm

## Desenvolvimento

Instale as dependências:

```bash
npm install
```

Rode o servidor local:

```bash
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## Validação

Rode os checks antes de commit ou deploy:

```bash
npm run lint
npm run build
git diff --check
git status --short
```

## Validação pelo celular

Rode o servidor aceitando conexões da rede local:

```bash
npm run dev -- --hostname 0.0.0.0
```

Descubra o IP local do computador:

```bash
ip -4 addr
```

No celular, conectado ao mesmo Wi-Fi, acesse:

```text
http://IP_DO_COMPUTADOR:3000
```

Valide a primeira dobra, imagens, ausência de overflow horizontal e o botão de WhatsApp.

## Deploy na Vercel

Ao publicar este app como raiz do repositório `christian-goncalves/HTML_clone`, a Vercel deve detectar Next.js automaticamente.

- Framework Preset: Next.js
- Build Command: `npm run build`
- Output Directory: padrão do Next.js

Não commitar `.next/`, `node_modules/`, `.env*`, `.vercel/` ou `next-env.d.ts`.
