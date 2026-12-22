---
paths:
  - 'src/services/**'
  - 'src/contexts/**'
  - 'src/utils/**'
  - 'src/types/**'
  - 'firestore.rules'
---

# Dados, cache e Firestore

- O app baixa a coleção `species` inteira e filtra na memória. Não pagine.
- Use `getDocsFromServer` e `getDocFromServer`. O cache só é trocado quando o download traz alguma espécie.
- Aparelho passa sempre por `storageAdapter`. Chave já usada não muda de nome nem de formato sem tratar o valor antigo.
- `clearSpeciesCache()` apaga só o catálogo. Preferências e introdução vista ficam.
- Campo novo em `Species` é opcional: o cache e as espécies antigas não o têm. Siga "Adding a new species field" em [docs/CONTRIBUTING.md](../../docs/CONTRIBUTING.md).
- O relato de erro e o `firestore.rules` validam os mesmos campos e limites. Mudou um, mude o outro. O arquivo de regras **não se publica sozinho**, e publicar precisa do ok do dono.
- O link compartilhado nunca pode travar a introdução: `getSharedSpeciesId()` não rejeita e desiste da Google Play em 2 segundos.
- Lógica nova vai em `src/utils/` como função pura, com teste em `__tests__/`.

Detalhes: [docs/DATA_FLOWS.md](../../docs/DATA_FLOWS.md).
