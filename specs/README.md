# Specs

Uma spec diz **o que o app deve fazer**, sem depender de ler o código. As de 01 a 08 descrevem o que já existe na versão 1.1.0.

| Spec                                                   | Cobre                                                    |
| ------------------------------------------------------ | -------------------------------------------------------- |
| [01. Catálogo](01-catalogo.md)                         | Espécies, download, uso sem internet                     |
| [02. Busca e filtros](02-busca-e-filtros.md)           | Galeria, busca, biomas, filtros avançados                |
| [03. Perfil da espécie](03-perfil-da-especie.md)       | Conteúdo da página, fotos, compartilhar                  |
| [04. Conservação](04-conservacao.md)                   | Aba de conservação e regra dos status                    |
| [05. Links compartilhados](05-links-compartilhados.md) | Do link enviado até a espécie aberta no app              |
| [06. Introdução e ajustes](06-introducao-e-ajustes.md) | Primeira abertura, idioma, tema, limpar dados, aba Sobre |
| [07. Relato de erro](07-relato-de-erro.md)             | Formulário, limites e privacidade                        |
| [08. Site](08-site.md)                                 | Página inicial, páginas de espécie, política             |

O que ainda não foi feito está em [Pendências e ideias](../docs/IMPROVEMENTS.md).

## Como usar

1. **Mudança pequena** (texto, correção): ajuste a spec do assunto no mesmo commit.
2. **Funcionalidade nova:** copie o [modelo](_modelo.md) para `specs/NN-nome.md`, preencha e peça o ok do dono antes de programar.
3. **Depois de lançar:** mude o estado para "no ar" e tire o item das pendências.

Se a spec e o código discordarem, vale o código, e a spec deve ser corrigida.
