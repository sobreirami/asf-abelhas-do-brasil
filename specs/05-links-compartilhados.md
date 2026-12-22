# 05. Links compartilhados

- **Estado:** página da espécie no ar no site desde 22/12/2026. Abrir a espécie depois da introdução está na versão 1.1.0, na Google Play desde 22/12/2026

## O que a pessoa ganha

Recebe o link de uma abelha e chega naquela abelha, mesmo que ainda não tenha o app.

## Como funciona

O link é `https://asfabelhasdobrasil.com.br/species/{id}`.

| Quem abre                              | O que acontece                                                                                      |
| -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Android com o app e domínio verificado | Abre direto no perfil                                                                               |
| Android no navegador                   | Página da espécie com o botão "Abrir no app"                                                        |
| Android sem o app                      | O botão leva à Google Play. Depois de instalar e passar pela introdução, o app abre naquela espécie |
| iPhone ou computador                   | Página da espécie com o botão da Google Play                                                        |

## Regras

- A introdução nunca espera a Google Play por mais de 2 segundos nem falha por causa dela. Sem resposta, a pessoa cai na galeria.
- "Pular" também leva à espécie.
- Isso vale só na primeira abertura.
- O id da espécie nunca muda: os links já enviados dependem dele.
- Espécie que está no Firestore, mas não em `species-data.json`, cai na página "Esta página abre no app".

## Limites conhecidos

- O Android confere o domínio na instalação. Quem instalou antes de 22/12/2026, às 15h49, pode precisar reinstalar para o link abrir direto.
- O caminho completo, da loja até a espécie, só dá para testar com o app instalado pela Google Play.
- No iPhone o link não abre o app: falta a versão para iOS.
