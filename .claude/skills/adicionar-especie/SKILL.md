---
name: adicionar-especie
description: Pesquisa, cadastra ou corrige espécies de abelha no catálogo (scripts/species-data.json), com fontes, fotos com crédito e importação para o Firestore. Use quando pedirem para adicionar, corrigir ou revisar uma espécie.
argument-hint: '[nome popular ou científico]'
---

# Adicionar ou corrigir uma espécie

Pedido: $ARGUMENTS

1. **Confira se já existe.** Procure em `scripts/species-data.json` pelo nome científico, pelo nome popular e em `otherNames`. Nomes populares repetidos são aceitos, porque o científico diferencia.
2. **Pesquise em fontes reais:** artigo com DOI, Portaria MMA 148/2022, IUCN, Catálogo Moure. Confirme o nome científico atual, porque há espécies que foram divididas. Abra cada link antes de usar.
3. **Escreva a entrada** seguindo o bloco `instructions` do arquivo e uma espécie parecida como modelo.
   - `id` em letras minúsculas, sem acento, com hífens. Ele vira o endereço do link e não muda mais.
   - O que não tiver fonte fica de fora. `sizeMm`, `rationalBox`, `trapNest` e `conservationNote` são opcionais.
   - A ordem no arquivo não importa: o app ordena pelo nome popular.
4. **Fotos:** `node scripts/fetch-inaturalist-photos.js --ids=<id>` busca fotos com licença aberta e crédito. Depois preencha `photos.thumbnail`, `photos.media` e `photos.original` com a primeira foto nos tamanhos `square`, `medium` e `large`. Veja a foto: ela precisa ser da espécie e mostrar a abelha. Não use `backfill-covers.js --write` para isso, porque ele também grava no Firestore.
5. **Confira:** `node scripts/build-species-pages.js`, abra `web/species/<id>.html` e rode as quatro conferências do CLAUDE.md.
6. **Atualize os números** em `web/index.html`, `store/play/listing.pt-BR.md` e `specs/01-catalogo.md`, se a quantidade ou o status mudou.
7. **Mostre ao dono** um resumo com as fontes e o que ficou vazio. **Peça o ok para importar.**
8. **Com o ok:** `node scripts/import-species.js` simula. Depois, `--write` cria só as novas e `--write --force` regrava **todas** as espécies com o conteúdo do arquivo. Use `--force` só para correção e avise disso no pedido.
9. **Commit e push.** O site ganha a página da espécie. No app, ela aparece quando o cache passa de 24 horas ou quando a pessoa puxa a lista para atualizar.
