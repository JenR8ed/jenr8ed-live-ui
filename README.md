# jenr8ed-live-ui

Cloudflare Pages site serving [jenr8ed.live](https://www.jenr8ed.live) — "JenR8ed | Edge Agent Terminal".

## Structure

- `public/index.html` — the single-page terminal UI served at the root.
- `functions/api/chat.js` — Cloudflare Pages Function backing the chat endpoint.
- `docs/` — project notes.

Static, no build step: Cloudflare Pages deploys `public/` plus `functions/` from `main`.
Portfolio: [jenr8edai.com](https://www.jenr8edai.com)
