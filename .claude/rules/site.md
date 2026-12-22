---
paths:
  - 'web/**'
  - 'scripts/build-species-pages.js'
  - '.github/workflows/deploy-web.yml'
---

# Site

- Tudo em `web/` é público e vai ao ar no push para a `main`.
- Mudou `web/styles.css`? Aumente o `?v=` nas três páginas de `web/` e em `scripts/build-species-pages.js`.
- Não mude os endereços `/privacidade` e `/species/{id}`: a loja, o app e links já enviados dependem deles.
- `.well-known/assetlinks.json` tem os certificados da Google Play e do EAS. Sem eles, o link para de abrir o app.
- As telas do app no site e na loja são as mesmas: troque `web/assets/screen-*` e `store/play/screenshots/` juntos.
- Confira em celular (360 px), tela média e computador antes do push.

Detalhes: [docs/WEBSITE.md](../../docs/WEBSITE.md).
