# 07. Relato de erro

- **Estado:** no ar desde a 1.0.0

## O que a pessoa ganha

Avisa que uma informação ou foto está errada, sem criar conta.

## Como funciona

1. "Reportar Erro", no fim do perfil, abre o formulário com o nome da espécie.
2. A pessoa escolhe o tipo, descreve o problema e, se quiser, deixa o e-mail.
3. Ao enviar, aparece o agradecimento e o formulário fecha.

| Campo     | Regra                                        |
| --------- | -------------------------------------------- |
| Tipo      | informação incorreta, imagem errada ou outro |
| Descrição | obrigatória, até 500 caracteres              |
| E-mail    | opcional, até 254 caracteres                 |

| Situação        | O que aparece                                                     |
| --------------- | ----------------------------------------------------------------- |
| Descrição vazia | Pede para descrever o problema                                    |
| Falha no envio  | Pede para conferir a conexão e tentar de novo                     |
| Sem internet    | O botão fica carregando até a conexão voltar. Está nas pendências |

## Dados

- Vai para a coleção `reports` do Firestore com espécie, tipo, descrição, e-mail, data e situação "pendente".
- `firestore.rules` só aceita criar, com os mesmos limites do formulário. Ninguém lê, muda ou apaga pelo app.
- O dono lê os relatos no console do Firebase. Não há aviso automático de relato novo.
- **É o único dado pessoal que o app recebe.** Campo novo aqui exige rever a política de privacidade e a segurança dos dados da loja.
