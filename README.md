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
A calculadora também vira um app Android com o [Capacitor](https://capacitorjs.com). O site continua igual: o app usa os mesmos `index.html`, `main.js` e `style.css`.

```
calculadora/
├── index.html, main.js, style.css   o site (usado também no app)
├── capacitor.config.json            nome do app e pacote com.rayandiniz.calculadora
├── scripts/copiar-web.mjs           copia o site para www/ antes de montar o app
├── android/                         projeto Android gerado pelo Capacitor
└── .github/workflows/android-apk.yml  gera o APK de debug no GitHub Actions
```

**Gerar o APK pelo GitHub:** cada push na branch `android-capacitor` roda o workflow "APK Android (debug)". O APK fica em Actions → execução → Artifacts → `calculadora-debug-apk`.

**Gerar o APK no seu PC** (precisa de Node 24, JDK 21 e Android SDK, que vem com o Android Studio):

```bash
npm install
npm run android:apk        # APK em android/app/build/outputs/apk/debug/app-debug.apk
npm run android:open       # ou abre o projeto no Android Studio
```

Sempre que mudar o site, rode `npm run android:sync` para atualizar o app.
