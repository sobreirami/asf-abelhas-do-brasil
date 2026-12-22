# 01. Catálogo

- **Estado:** no ar desde a 1.0.0

## O que a pessoa ganha

Consulta todas as espécies, inclusive no meio do mato, sem internet.

## Como funciona

1. Ao abrir, o app mostra na hora o catálogo salvo no aparelho.
2. Se não há catálogo salvo, ou se ele tem mais de 24 horas, o app baixa todas as espécies e troca o que estava salvo.
3. Puxar a galeria para baixo sempre baixa de novo.
4. As espécies aparecem em ordem alfabética do português.
5. As fotos vêm da internet. Sem foto, ou com falha ao carregar, aparece a abelha padrão. Nos destaques, a abelha padrão cobre só a falta de foto.

| Situação                         | O que aparece                                           |
| -------------------------------- | ------------------------------------------------------- |
| Primeira abertura, baixando      | Blocos de carregamento                                  |
| Sem internet, com catálogo salvo | O catálogo salvo, sem aviso                             |
| Sem internet, sem catálogo salvo | "Não foi possível carregar" e botão para tentar de novo |

## Regras

- Um download que falha ou volta vazio **nunca** apaga o catálogo salvo.
- Busca, filtros e números usam sempre o catálogo inteiro.

## Conteúdo em 22/12/2026

| Item                           | Valor                              |
| ------------------------------ | ---------------------------------- |
| Espécies                       | 44                                 |
| Em destaque                    | 9                                  |
| Sociais, solitárias e comunais | 38, 5 e 1                          |
| Com referência científica      | 44                                 |
| Sem foto                       | 2 (`abelha-cortadeira` e `benjoi`) |
| Com tamanho informado          | nenhuma, por falta de fonte        |

O conteúdo existe só em português. A interface tem três idiomas.

Regras para escrever uma espécie: [`/adicionar-especie`](../.claude/skills/adicionar-especie/SKILL.md).
