---
name: lancar-versao
description: Prepara e publica uma nova versão do aplicativo Android na Google Play, com versão, build no EAS, teste e envio. Use quando pedirem para lançar, publicar ou subir uma versão do app.
argument-hint: '[versão, por exemplo 1.2.0]'
---

# Lançar uma versão na Google Play

Versão pedida: $ARGUMENTS

O envio para a Google precisa do **ok do dono para esta versão**. O ok de outra versão não vale.

1. **Escolha o número** com [docs/VERSIONING.md](../../../docs/VERSIONING.md). Liste o que mudou desde o commit da última versão.
2. **Atualize** `version` em `app.config.js`, `package.json` e `package-lock.json` (`npm version <versão> --no-git-tag-version` cuida dos dois últimos). O número interno (`versionCode`) sobe sozinho no EAS.
3. **Rode as quatro conferências** do CLAUDE.md, faça commit e push.
4. **Abra a versão de release no emulador**, não só a de teste. O R8 encolhe o código apenas na release e pode quebrar o que funcionava. Veja [docs/TESTING.md](../../../docs/TESTING.md).
5. **Confira privacidade e ficha.** Permissão, SDK ou dado novo exige rever `web/privacidade.html` e `store/play/listing.pt-BR.md`. Tela muito diferente pede capturas novas na loja e no site.
6. **Gere o pacote:** `eas build --platform android --profile production`. Baixe o `.aab` e confira versão e assinatura.
7. **Escreva as novidades** em português simples, com até 500 caracteres.
8. **Peça o ok** mostrando a versão, as novidades e o que foi testado.
9. **Com o ok, envie** pela Play Console. O `.aab` passa do limite de envio do navegador automático, então o dono arrasta o arquivo. `eas submit` só funciona com uma chave de conta de serviço do Google, que ainda não existe.
10. **Depois:** registre a versão em `docs/VERSIONING.md`. Confira a página da loja e, com o app instalado por ela, um link compartilhado.

Senhas e códigos são sempre digitados pelo dono.
