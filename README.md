<p align="center">
  <img src="store/play/feature-graphic.png" alt="Abelhas do Brasil" width="720">
</p>

<h1 align="center">Abelhas do Brasil</h1>

<p align="center">
  Guia de bolso gratuito das abelhas nativas do Brasil, das abelhas sem ferrão (ASF)<br>
  às mamangavas e abelhas-das-orquídeas.
</p>

<p align="center">
  <a href="https://play.google.com/store/apps/details?id=com.sobreirami.asfabelhasdobrasil"><b>Baixar na Google Play</b></a> ·
  <a href="https://asfabelhasdobrasil.com.br">Site</a> ·
  <a href="https://asfabelhasdobrasil.com.br/privacidade">Privacidade</a>
</p>

## O app em imagens

<table>
  <tr>
    <td align="center"><img src="store/play/screenshots/1-galeria.png" alt="Galeria de espécies com busca e biomas" width="200"><br><b>Galeria</b><br>busca, biomas e destaques</td>
    <td align="center"><img src="store/play/screenshots/2-especie.png" alt="Perfil de uma espécie de abelha" width="200"><br><b>Perfil da espécie</b><br>ninho, plantas e referências</td>
    <td align="center"><img src="store/play/screenshots/3-conservacao.png" alt="Aba de conservação das espécies" width="200"><br><b>Conservação</b><br>quais estão ameaçadas</td>
    <td align="center"><img src="store/play/screenshots/4-filtros.png" alt="Filtros avançados" width="200"><br><b>Filtros</b><br>região, bioma, temperamento</td>
  </tr>
</table>

## O que tem dentro

|                  |                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------ |
| **Catálogo**     | 44 espécies, com referências científicas em todas                                    |
| **Perfil**       | temperamento, ninho, biomas, regiões, plantas favoritas e conservação com a fonte    |
| **Busca**        | pelo nome popular ou científico, sem se preocupar com acento, e seis filtros         |
| **Fotos**        | do iNaturalist, com autor e licença                                                  |
| **Sem internet** | o catálogo fica salvo no aparelho depois do primeiro acesso                          |
| **Links**        | cada espécie tem uma página no site, que abre o app ou leva à loja                   |
| **Idiomas**      | interface em português, inglês e espanhol. Os textos das espécies estão em português |

Não tem anúncio, cadastro nem ferramenta de análise de uso.

## Como rodar

Precisa de Node 24.12 ou mais novo, um projeto no Firebase e, para o emulador, Android Studio com JDK 17. A lista completa está em [docs/SETUP.md](docs/SETUP.md).

```bash
git clone https://github.com/sobreirami/asf-abelhas-do-brasil.git
cd asf-abelhas-do-brasil
cp .env.example .env    # preencha com os dados do Firebase
npm ci
npm run android         # ou npm run ios
```

Antes de cada commit:

```bash
npm run lint && npm run format:check && npm run type:check && npm test
```

**Stack:** Expo SDK 58, React Native 0.88, React 19.3, Expo Router, Firebase Firestore, Reanimated, TypeScript.

## Estrutura do repositório

| Pasta                 | O que é                                                                      |
| --------------------- | ---------------------------------------------------------------------------- |
| [`src/`](src)         | **O aplicativo.** Telas em `app/`, componentes, contextos, serviços e textos |
| [`scripts/`](scripts) | O catálogo (`species-data.json`) e os scripts que o publicam                 |
| [`web/`](web)         | **O site publicado** em asfabelhasdobrasil.com.br                            |
| [`store/`](store)     | Texto e imagens da ficha da Google Play                                      |
| [`assets/`](assets)   | Ícones, ilustrações e animações do app                                       |
| [`docs/`](docs)       | Guias técnicos, em inglês                                                    |
| [`specs/`](specs)     | O que cada parte do app deve fazer, e o modelo de spec nova                  |
| [`.claude/`](.claude) | Regras, skills e permissões do Claude Code                                   |

`android/`, `ios/` e `web/species/` são gerados e não entram no Git.

## Por onde começar

| Quero                                 | Leia                                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Pedir uma mudança para o Claude       | [CLAUDE.md](CLAUDE.md), que ele lê sozinho ao abrir o repositório                                 |
| Entender como o código funciona       | [Arquitetura](docs/ARCHITECTURE.md) e [Fluxo de dados](docs/DATA_FLOWS.md)                        |
| Saber como uma tela deve se comportar | [Specs](specs/README.md)                                                                          |
| Adicionar uma espécie                 | A skill [`/adicionar-especie`](.claude/skills/adicionar-especie/SKILL.md)                         |
| Conferir uma mudança                  | [Testes](docs/TESTING.md)                                                                         |
| Mexer no site                         | [Site](docs/WEBSITE.md)                                                                           |
| Lançar uma versão                     | [Versões](docs/VERSIONING.md) e a skill [`/lancar-versao`](.claude/skills/lancar-versao/SKILL.md) |
| Escolher o próximo trabalho           | [Pendências e ideias](docs/IMPROVEMENTS.md)                                                       |

Encontrou uma informação errada sobre uma espécie? Use "Reportar erro" no perfil dela, no app, ou abra uma [issue](https://github.com/sobreirami/asf-abelhas-do-brasil/issues).
