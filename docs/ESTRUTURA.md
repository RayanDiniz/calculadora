# Estrutura do repositório

A Calculadora é um app web feito com HTML, CSS e JavaScript puro. Esse mesmo código vira o site, o app Android e os apps de desktop.
Cada plataforma tem a sua pasta, e o que é comum fica em `web/`.

```
calculadora/
├── web/                         Base de tudo: o site e o conteúdo dos apps
│   ├── index.html               tela da calculadora
│   ├── css/style.css            visual (cores da ZinidTech)
│   ├── js/calculo.js            cálculo das contas, sem eval
│   ├── js/historico.js          histórico guardado no aparelho
│   ├── js/app.js                botões, teclado e tela
│   ├── icone.svg                ícone da aba do navegador
│   └── politica-de-privacidade.html
├── android/                     App Android (projeto nativo do Capacitor)
├── desktop/                     Apps de desktop (Electron)
│   ├── electron/main.cjs        janela do app, comum a Linux e Windows
│   ├── linux/icon.png           recurso só do Linux (AppImage e .deb)
│   └── windows/icon.ico         recurso só do Windows (instalador e portátil)
├── play-store/                  Textos, ícone, destaque e capturas da página da Play Store
├── design/icones/               Ícone da Calculadora e o script que gera todos os tamanhos
├── tests/                       Testes do cálculo e do histórico (npm test)
├── docs/                        Esta documentação
├── .github/workflows/           Builds, APK de teste, AAB da loja e versões oficiais
├── capacitor.config.json        Configuração do app Android (lê a pasta web/)
├── netlify.toml                 Publica só a pasta web/ no site e define os cabeçalhos de segurança
└── package.json                 Comandos (npm run ...) e configuração do empacotamento do desktop
```

## Como cada plataforma usa a pasta web/

| Plataforma | Como funciona | Comando |
|---|---|---|
| Site | A Netlify publica `web/` (ver `netlify.toml`) | automático a cada push na `main` |
| Android | O Capacitor copia `web/` para dentro do app | `npm run android:sync` e `npm run android:apk` |
| Linux | O Electron abre `web/index.html` numa janela | `npm run desktop` e `npm run desktop:linux` |
| Windows | O mesmo app do Electron, empacotado para Windows | `npm run desktop:windows` |

## Workflows

| Workflow | Quando roda | O que faz |
|---|---|---|
| APK Android (debug) | push na `main` e PRs | testes, APK de debug e conferência da assinatura; na `main` cria a pré-release de teste `teste-N` |
| Apps de desktop | push na `main` e PRs | gera AppImage, .deb, instalador e portátil |
| AAB para a Play Store | quando você manda | AAB assinado para enviar ao Play Console |
| Versão oficial (downloads) | quando você manda | cria a versão `vX.Y.Z` em Releases com os instaláveis das três plataformas |

## Decisões

- **Sem framework nem etapa de build no site.** A calculadora é pequena; HTML, CSS e JS puros abrem em qualquer lugar e não precisam de compilação.
- **Uma pasta `web/` para todos.** O Capacitor e o Electron leem a mesma pasta, então uma mudança no site chega aos apps sem cópia manual.
- **Cálculo próprio, sem `eval`.** O `eval` executa qualquer código que estiver na tela e exige liberar `unsafe-eval` na política de segurança. O `calculo.js` só entende números e os quatro sinais.
- **Scripts clássicos, sem módulos.** Os apps abrem a página como arquivo local, e módulos JavaScript não carregam assim em todos os ambientes.
- **Linux e Windows dividem o código do Electron.** O que muda entre eles é só o empacotamento e o ícone, por isso cada um tem a sua pasta de recursos.
- **Nomes fixos nos instaláveis.** Cada versão oficial usa os mesmos nomes de arquivo, então o link de "baixar a última versão" no README nunca muda.

Veja também `SEGURANCA.md`, `VERSOES.md` e `PLAY-STORE.md`.
