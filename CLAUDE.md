# Abelhas do Brasil: guia para o Claude

Guia de bolso das abelhas nativas do Brasil: aplicativo Expo / React Native, publicado na Google Play (`com.sobreirami.asfabelhasdobrasil`), e site em [asfabelhasdobrasil.com.br](https://asfabelhasdobrasil.com.br). ASF quer dizer "abelhas sem ferrão". Grátis, sem anúncio, sem cadastro.

Responda ao dono do projeto em **português**, em linguagem simples. Faça você mesmo o código, os textos e as conferências: não proponha caminhos que exijam que ele programe.

## Comandos

```bash
npm ci
npm start               # servidor do Expo
npm run android         # emulador Android (npm run ios para iOS)
npm run lint && npm run format:check && npm run type:check && npm test   # antes de todo commit
npm test -- speciesFilters                 # só um arquivo de teste
node scripts/build-species-pages.js        # gera web/species/ (fora do Git)
```

As mesmas quatro conferências rodam no GitHub Actions a cada push na `main`. Elas não abrem o app: mudança de tela precisa ser vista no emulador ([docs/TESTING.md](docs/TESTING.md)).

## Onde fica cada coisa

| Pasta                    | Conteúdo                                                                     |
| ------------------------ | ---------------------------------------------------------------------------- |
| `src/app/`               | Rotas do Expo Router. Abas: galeria (`index`), `conservation`, `about`       |
| `src/components/`        | Componentes. Os genéricos ficam em `ui/`                                     |
| `src/contexts/`          | Tema, idioma, filtros e catálogo (`SpeciesContext`)                          |
| `src/services/`          | Firestore, cache no aparelho, link compartilhado                             |
| `src/utils/`             | Funções puras, com teste                                                     |
| `src/locales/`           | Textos em `pt-BR.ts`, `en.ts` e `es.ts`                                      |
| `src/constants/theme.ts` | Cores, espaços e fontes                                                      |
| `scripts/`               | Catálogo (`species-data.json`), importação para o Firestore, páginas do site |
| `web/`                   | **Site público** (GitHub Pages)                                              |
| `store/play/`            | Ficha e imagens da Google Play                                               |
| `docs/`                  | Guias técnicos, em inglês                                                    |
| `specs/`                 | O que cada parte do app deve fazer, em português                             |
| `.claude/`               | Regras por pasta, skills, permissões e formatação automática                 |

`android/`, `ios/`, `dist/` e `web/species/` são gerados. Não edite: configuração nativa vai em `app.config.js`.

## Regras que não podem quebrar

### Produção

- **Push na `main` que toque em `web/`, `scripts/species-data.json`, `scripts/build-species-pages.js` ou `.github/workflows/deploy-web.yml` publica o site na hora.**
- **Precisa do ok do dono, a cada vez:** gravar no Firestore (`--write` nos scripts), publicar `firestore.rules`, enviar versão para a Google Play. O Firestore é um só, o mesmo que os usuários leem.
- Quem já instalou o app continua numa versão antiga. Campo do catálogo não pode ser renomeado nem removido sem pensar nela, e campo novo é opcional.
- O id de uma espécie é o endereço do link compartilhado. Não mude nem reaproveite.

### Segredos e dados pessoais

- O repositório é **público**. Nunca coloque nele `.env`, `serviceAccountKey.json`, chave, senha ou token.
- O app só recebe dados pelo relato de erro. Coleta, permissão, SDK ou serviço novo exige rever `web/privacidade.html` e a segurança dos dados na loja (`store/play/listing.pt-BR.md`) **antes** de publicar. Avise o dono.

### Catálogo

- Todo fato sobre abelha precisa de fonte real em `scientificArticles`. Sem fonte, deixe o campo vazio. Não chute.
- `conservationStatus` sempre com `conservationSource`.
- Foto só com licença Creative Commons e crédito.
- Busca, filtros e números de conservação usam o catálogo inteiro, nunca uma página dele.

### Código

- Código, comentários, documentação técnica e commits em **inglês**. Texto de tela nasce em português e entra nos **três** arquivos de `src/locales/`.
- Cor vem de `Colors[colorScheme]` e espaço de `Spacing.*`. Texto sobre amarelo usa `colors.onPrimary`, nunca branco.
- TypeScript estrito, sem `any`. `use(Context)` em vez de `useContext`. Sem `React.FC`.
- Offline, use `getDocsFromServer` e `getDocFromServer`: `getDocs` devolve lista vazia em vez de erro e apagaria o cache.
- Não importe `@react-navigation/*`: use o que o `expo-router` reexporta.
- Não suba versões fixadas sem conferir: elas seguem o Expo SDK 58 (`npx expo install --check`).

As regras de cada pasta estão em [`.claude/rules/`](.claude/rules) e entram sozinhas quando você abre um arquivo dela.

## Como trabalhar

1. Leia a spec do assunto em [`specs/`](specs/README.md). Mudança grande ganha uma spec nova, feita com o [modelo](specs/_modelo.md).
2. Faça a mudança com teste, quando houver lógica.
3. Rode as quatro conferências. Se mexeu em tela, veja no emulador, nos temas claro e escuro e nos três idiomas.
4. Atualize no mesmo commit a spec e o guia que ficaram diferentes do código. Se discordarem, vale o código.
5. Commit em inglês, no formato [Conventional Commits](docs/CONTRIBUTING.md), e push direto na `main`. Sem pull request e sem force-push.

Skills: `/adicionar-especie` (pesquisar e cadastrar espécie) e `/lancar-versao` (nova versão na Google Play).

## Leitura por assunto

Abra só o que a tarefa pede.

- [Arquitetura](docs/ARCHITECTURE.md) · [Fluxo de dados](docs/DATA_FLOWS.md) · [Padrões de código](docs/PATTERNS.md) · [Design](docs/DESIGN.md)
- [Instalação, Firestore e EAS](docs/SETUP.md) · [Testes](docs/TESTING.md) · [Site](docs/WEBSITE.md)
- [Versões e lançamento](docs/VERSIONING.md) · [Contribuição](docs/CONTRIBUTING.md) · [Histórico](docs/HISTORY.md)
- [Specs](specs/README.md) · [Pendências e ideias](docs/IMPROVEMENTS.md)
