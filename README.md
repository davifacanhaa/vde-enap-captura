# VDE ENAP — Página de captura

Captura da aula gratuita do **VDE ENAP** (1ª prova do Exame Nacional da
Advocacia Pública, AGU). Feita a partir da `vde-enam-captura`.

- `/` usa a headline 1, `/v2` usa a headline 2 (o lead chega com `variante: h1|h2`).
- Data/hora da aula, headlines, linha do tempo das portarias, disciplinas e
  carreiras ficam em constantes no topo de [`app/landing.tsx`](app/landing.tsx).
- O formulário envia `{ nome, whatsapp, email, origem, variante }` via POST JSON
  para `NEXT_PUBLIC_LEAD_ENDPOINT` (ver `.env.example`). Sem endpoint, só mostra sucesso.

```bash
npm install
npm run dev
```
