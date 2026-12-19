# Análise de segurança

Revisão feita em 19/12/2026, na reorganização do repositório. A Calculadora não tem conta, servidor nem internet:
o risco real é pequeno, mas o código agora segue as boas práticas para web, Android e desktop.

## O que foi encontrado e corrigido

| Ponto | Antes | Agora |
|---|---|---|
| Cálculo com `eval` | A conta da tela era executada como código JavaScript. | `web/js/calculo.js` lê só números e os quatro sinais; qualquer outra coisa vira "Erro". Testes em `tests/`. |
| Política de segurança de conteúdo (CSP) | Nenhuma. | CSP na página e nos cabeçalhos do site: só scripts e estilos do próprio app, sem conexões externas, sem ser aberto dentro de outro site. |
| Cliques no HTML (`onclick`) | Código JavaScript dentro do HTML. | Os botões usam `data-*` e os eventos ficam em `app.js`, o que permite a CSP sem `unsafe-inline`. |
| O que o site publicava | A Netlify publicava o repositório inteiro (Android, workflows, scripts). | `netlify.toml` publica só `web/`. |
| Cabeçalhos do site | Nenhum. | `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e `frame-ancestors 'none'`. |
| App de desktop (Electron) | Usava os padrões do Electron, que já eram seguros, sem dizer isso no código. | `contextIsolation`, `sandbox` e `nodeIntegration: false` explícitos; a janela não navega nem abre outras janelas; pedidos de câmera, microfone e afins são negados. |
| Pacotes dentro do app de desktop | O Capacitor ia junto no app de desktop sem necessidade. | Todos os pacotes são só de desenvolvimento; o app empacotado leva apenas `web/` e `desktop/electron/`. |
| Histórico | Gravado e lido sem conferência. | Itens lidos são conferidos; dados estranhos são ignorados. A lista é montada com `textContent`, nunca com HTML. |
| Workflows do GitHub | Permissões padrão. | Permissão só de leitura por padrão; escrita só onde cria releases. O número da versão é conferido antes de usar. |

## O que continua igual, e por quê

- **Permissão de internet no Android.** Vem do modelo do Capacitor. O app não faz nenhuma conexão, e a CSP (`connect-src 'none'`) bloqueia qualquer uma.
- **Alertas do Dependabot.** Restam alertas em ferramentas de build (`tar`, `glob`, `minimatch`, `semver`, dentro do electron-builder e do Capacitor CLI).
  Eles não vão dentro de nenhum app; só afetariam a máquina de build ao abrir arquivos maliciosos. A correção total pede versões novas com mudanças grandes,
  então fica para quando essas ferramentas atualizarem. Os pacotes que vão para produção têm 0 alertas (`npm audit --omit=dev`).
- **Executável do Windows sem assinatura de código.** O Windows mostra o aviso do SmartScreen. Para tirar o aviso é preciso um certificado de assinatura de código, que é pago.

## Chave da Play Store

A chave de envio nunca fica no repositório. Ela entra só pelos secrets do GitHub, é montada num arquivo temporário durante o build e apagada no fim.
O build das PRs testa a assinatura com uma chave descartável criada na hora.
