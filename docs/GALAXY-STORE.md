# Publicar a Calculadora na Galaxy Store (Samsung)

Textos e imagens da ficha: `galaxy-store/textos.md` e a pasta `play-store/`.

## 1. Conta de vendedor (é com você)

Para distribuir app Android na Galaxy Store, mesmo gratuito, a conta precisa de **status de vendedor comercial**.
Conta de vendedor privado (pessoa física) serve só para gerenciar, não para publicar app
([Samsung: prepare](https://developer.samsung.com/galaxy-store/prepare.html),
[fórum da Samsung](https://forum.developer.samsung.com/t/upload-an-android-app-game-as-a-private-seller/41239)).

1. **Conta Samsung:** o e-mail dela vira o login do Seller Portal. A Samsung prefere e-mail de domínio próprio da empresa;
   com Gmail, ela pode pedir uma explicação.
2. **País:** vem da conta Samsung e não muda depois. Precisa ser o mesmo país da conta de recebimento.
3. **Cadastro no Seller Portal** (seller.samsungapps.com) como **Corporate Seller**, com o nome da empresa igual ao do CNPJ
   (o MEI da ZinidTech serve: não precisa ser empresa grande, só mostrar que existe o negócio).
4. **Dados financeiros:** PayPal é o caminho mais simples. O titular precisa ser o mesmo nome da empresa cadastrada.
   Documentos em inglês.
5. **Verificação da empresa:** o jeito mais fácil é o número **D-U-N-S**. No Brasil ele sai pela CIAL Dun & Bradstreet;
   o pedido gratuito leva até 30 dias úteis ([CIAL D&B](https://en.cialdnb.com/duns-number)).
   Sem D-U-N-S, a Samsung aceita documento equivalente do país.
6. **Pedir o status de vendedor comercial** no Seller Portal. A aprovação leva alguns dias; a conferência do D-U-N-S e a
   do banco podem levar até 10 dias úteis cada.

Aceitar os termos, enviar documentos e confirmar a identidade são passos seus.

## 2. APK assinado com a chave de envio

A versão oficial 1.0.0 saiu com o APK de **debug**, porque os secrets da chave ainda não existiam. A loja não aceita APK de debug.

1. Crie a chave e cadastre os 4 secrets como no `docs/PLAY-STORE.md` (passos 1 e 2). A mesma chave serve para Samsung e Google.
2. Em **Actions → Versão oficial (downloads)**, rode de novo com a versão **1.0.1** (a 1.0.0 já existe).
   No log do job android, tem que aparecer `assembleRelease`. Se aparecer `assembleDebug`, faltou algum secret.
3. O `Calculadora-Android.apk` dessa versão é o arquivo da Galaxy Store.

## 3. Registrar o app no Seller Portal

Botão **Add New Application** → Android. Salve cada aba antes de trocar de aba, senão perde o que digitou.

1. **App Information:** campos de `galaxy-store/textos.md`, ícone e 4 capturas.
2. **Binary:** envie o APK do passo 2.
3. **Country/Region & Price:** Gratuito; Brasil (ou mais países, com a descrição em inglês).
4. **Publication:** publicar depois da revisão, ou em data marcada.
5. **Data Safety:** não coleta nem compartilha dados.
6. **Submit:** envia para a revisão da Samsung. Esse envio é com você.

Fonte dos passos: [Samsung: launch](https://developer.samsung.com/galaxy-store/launch.html).
