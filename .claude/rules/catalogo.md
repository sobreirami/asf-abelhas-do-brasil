---
paths:
  - 'scripts/**'
---

# Catálogo e scripts

- `species-data.json` é a fonte da verdade do conteúdo. O bloco `instructions` no topo traz os valores aceitos de região, bioma, status e tags.
- Cada fato precisa de uma referência real em `scientificArticles`, com link que abre. Link de busca não vale.
- Status: Portaria MMA 148/2022 quando a espécie está nela, depois IUCN, senão `not-evaluated`. Preencha `conservationSource`.
- `nest` começa com um tipo curto, de até 30 caracteres, antes do `;`. É ele que aparece no quadro do perfil.
- Lacunas deixadas de propósito, por falta de fonte: tamanho (`sizeMm`), ninho-isca, várias caixas racionais, avaliação nacional de várias espécies e fotos de `abelha-cortadeira` e `benjoi`.
- Sem `--write`, `import-species.js` e `backfill-covers.js` só simulam. Com `--write`, gravam no **Firestore de produção**: peça o ok antes. `fetch-inaturalist-photos.js` altera o JSON direto.
- O JSON fica fora do Prettier. Grave com `JSON.stringify(data, null, 2)`.
- Push na `main` com mudança no JSON publica as páginas do site, mas não atualiza o app. O app lê o Firestore, e isso depende da importação.
- Número de espécies ou de ameaçadas mudou? Atualize `web/index.html` e `store/play/listing.pt-BR.md`.
