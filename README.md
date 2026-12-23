<p align="center">
  <img src="design/icones/calculadora-1024.png" alt="Ícone da Calculadora" width="128">
</p>

<h1 align="center">Calculadora</h1>

<p align="center">
  Calculadora simples, rápida e com histórico, da <b>ZinidTech</b>.<br>
  Funciona no navegador, no Android, no Linux e no Windows, sem anúncios e sem coletar dados.
</p>

<p align="center">
  <a href="https://calculadora-zinidtech.netlify.app"><img src="https://img.shields.io/badge/Web-abrir%20no%20navegador-e32636?style=flat-square&logo=googlechrome&logoColor=white" alt="Web"></a>
  <a href="https://github.com/RayanDiniz/calculadora/releases/download/teste-atual/Calculadora-Android-teste.apk"><img src="https://img.shields.io/badge/Android-baixar%20APK-101114?style=flat-square&logo=android&logoColor=3DDC84" alt="Android"></a>
  <a href="https://github.com/RayanDiniz/calculadora/releases/latest/download/Calculadora-Windows-Instalador.exe"><img src="https://img.shields.io/badge/Windows-baixar-101114?style=flat-square&logo=windows&logoColor=white" alt="Windows"></a>
  <a href="https://github.com/RayanDiniz/calculadora/releases/latest/download/Calculadora-Linux.AppImage"><img src="https://img.shields.io/badge/Linux-baixar-101114?style=flat-square&logo=linux&logoColor=white" alt="Linux"></a>
</p>

<p align="center">
  <img src="play-store/captura-1-historico.png" alt="Calculadora com histórico de contas" width="260">
</p>

## Baixar

A versão mais nova de cada plataforma está em **[Releases → Latest](https://github.com/RayanDiniz/calculadora/releases/latest)**,
e as versões antigas continuam na **[lista de versões](https://github.com/RayanDiniz/calculadora/releases)**.

| Plataforma | Download |
|---|---|
| 🌐 Web | [calculadora-zinidtech.netlify.app](https://calculadora-zinidtech.netlify.app) |
| 🤖 Android | [APK de teste mais novo](https://github.com/RayanDiniz/calculadora/releases/download/teste-atual/Calculadora-Android-teste.apk) |
| 🪟 Windows | [Instalador](https://github.com/RayanDiniz/calculadora/releases/latest/download/Calculadora-Windows-Instalador.exe) · [Portátil, sem instalar](https://github.com/RayanDiniz/calculadora/releases/latest/download/Calculadora-Windows-Portatil.exe) |
| 🐧 Linux | [AppImage](https://github.com/RayanDiniz/calculadora/releases/latest/download/Calculadora-Linux.AppImage) · [.deb (Debian, Ubuntu, Mint)](https://github.com/RayanDiniz/calculadora/releases/latest/download/Calculadora-Linux.deb) |

O APK do Android é sempre o teste mais novo da `main` (atualizado a cada mudança, sem precisar lançar versão).
Os instaláveis de Windows e Linux saem na versão oficial mais nova; veja [docs/VERSOES.md](docs/VERSOES.md).

No Android, permita instalar apps desta fonte quando o celular pedir. No Windows, se aparecer o aviso do SmartScreen,
clique em **Mais informações** e depois em **Executar assim mesmo**.

## Recursos

- Tela inteira no celular e nos apps, centralizada no computador.
- Histórico das contas: toque numa conta para usar o resultado de novo.
- Respeita a ordem das operações (× e ÷ antes de + e −) e arredonda o erro de ponto flutuante (0,1 + 0,2 = 0,3).
- Atalhos de teclado no computador: números, `+ - * /`, `Enter`, `Backspace` e `Esc`.
- Funciona sem internet. Sem anúncios, sem conta e sem coleta de dados ([política de privacidade](https://calculadora-zinidtech.netlify.app/politica-de-privacidade.html)).

## Estrutura

```
web/            o app em HTML, CSS e JavaScript: o site e a base de todas as plataformas
android/        app Android (Capacitor)
desktop/        apps de desktop (Electron): electron/ comum, linux/ e windows/ com os recursos de cada um
play-store/     textos e imagens da página da Play Store
design/icones/  ícone da Calculadora e o gerador de todos os tamanhos
tests/          testes do cálculo e do histórico
docs/           documentação
```

Detalhes em [docs/ESTRUTURA.md](docs/ESTRUTURA.md).

## Desenvolvimento

Precisa do Node 24. O Android pede também o JDK 21 e o Android SDK.

```bash
npm install
npm test                 # testes do cálculo e do histórico
npm run desktop          # abre o app de desktop
npm run desktop:linux    # gera AppImage e .deb em dist/
npm run desktop:windows  # gera o instalador e o portátil em dist/
npm run android:apk      # gera o APK de debug
```

Para ver o site, basta abrir `web/index.html` no navegador.

## Documentação

- [Estrutura e decisões](docs/ESTRUTURA.md)
- [Análise de segurança](docs/SEGURANCA.md)
- [Versões oficiais e downloads](docs/VERSOES.md)
- [Publicar na Play Store](docs/PLAY-STORE.md)
- [Ícone e estilo](design/icones/ESTILO.md)

## Ajude o projeto

Para apoiar o trabalho, você pode enviar um Pix pelo link https://livepix.gg/rayandiniz

<p align="center"><i>"É mais fácil vencer um mau hábito hoje do que amanhã."</i> - Confúcio</p>
