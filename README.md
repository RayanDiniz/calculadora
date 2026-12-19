<h1 align="center">
  <a href="calculadorajs-rayandiniz.netlify.app">
    🔗 Calculadora
  </a>
</h1>

<p align="center">Aplicativo de calculadora feito com JavaScript, HTML e CSS.🚀</p>
<p align="center"><i>"É mais fácil vencer um mau hábito hoje do que amanhã."</i> - Confúcio</p>

<div align="center">
  <img src="https://img.shields.io/static/v1?label=-&message=JavaScript&color=FFD700&style=flat-square&logo=javascript">
  <img src="https://img.shields.io/static/v1?label=-&message=HTML&color=D2691E&style=flat-square&logo=html5">
  <img src="https://img.shields.io/static/v1?label=-&message=CSS3&color=00BFFF&style=flat-square&logo=css3">
</div><br>

![CalculadoraJS](https://uploaddeimagens.com.br/images/004/063/247/full/imagem_2022-10-16_213840188.png?1665967122)

## :on: Execução
Para executar o projeto, basta rodar o "index.html" no navegador.
Você pode acessar a CalculadoraJS pelo site: https://calculadorajs-rayandiniz.netlify.app

## :sos: Ajude-me
Paara fazer uma doação pelo meu trabalho, você pode enviar um pix pelo link https://livepix.gg/rayandiniz

## :iphone: App Android (Capacitor)
A calculadora também vira app Android com o [Capacitor](https://capacitorjs.com) e app de desktop para Linux e Windows com o [Electron](https://www.electronjs.org). Os apps usam os mesmos `index.html`, `main.js` e `style.css` do site.

```
calculadora/
├── index.html, main.js, style.css   o site (usado também no app)
├── capacitor.config.json            nome do app e pacote com.rayandiniz.calculadora
├── scripts/copiar-web.mjs           copia o site para www/, que vai dentro dos apps
├── android/                         projeto Android gerado pelo Capacitor
├── electron/main.cjs                janela do app de desktop (Linux e Windows)
├── build/                           ícones do app de desktop (icon.png e icon.ico)
├── design/icones/                   estilo de ícones dos apps simples da ZinidTech
└── .github/workflows/               gera o APK e os apps de desktop no GitHub Actions
```

O site e os apps (Android, Linux e Windows) têm o mesmo visual, nas cores da ZinidTech, com um histórico das contas guardado no aparelho. No celular e nos apps a calculadora ocupa a tela inteira; no computador, o site mostra a calculadora centralizada.

**Baixar o APK para testar:** cada push na `main` gera uma pré-release de teste em **Releases** (ex.: "Calculadora (teste 12)"), com o arquivo `calculadora-teste-N.apk`. Dá para abrir a página Releases no celular e baixar direto, sem login. Pushes em outras branches e pull requests também geram o APK, mas só em Actions → execução → Artifacts → `calculadora-debug-apk`.

**Gerar o APK no seu PC** (precisa de Node 24, JDK 21 e Android SDK, que vem com o Android Studio):

```bash
npm install
npm run android:apk        # APK em android/app/build/outputs/apk/debug/app-debug.apk
npm run android:open       # ou abre o projeto no Android Studio
```

Sempre que mudar o site, rode `npm run android:sync` para atualizar o app.

**Apps de desktop:** `npm run desktop` abre o app no PC; `npm run desktop:linux` e `npm run desktop:windows` geram os instaláveis em `dist/`. Pelo GitHub, o workflow "Apps de desktop (Linux e Windows)" gera tudo a cada push na branch.

**Ícones:** veja `design/icones/ESTILO.md`. Depois de mudar um glifo, rode `npm run icones`.

**Play Store:** o passo a passo está em `docs/PLAY-STORE.md`; os textos e imagens da página da loja ficam em `loja/`, e a política de privacidade em `politica-de-privacidade.html`.
