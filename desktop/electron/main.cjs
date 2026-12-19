// App de desktop da calculadora (o mesmo para Linux e Windows).
// Abre a versão web (pasta web/) numa janela, com o Electron travado: sem Node na página,
// sem abrir outros sites e sem pedir permissões.
const { app, BrowserWindow, session, shell } = require("electron");
const path = require("node:path");

const PAGINA = path.join(__dirname, "..", "..", "web", "index.html");
const ICONE = path.join(__dirname, "..", "linux", "icon.png");

function criarJanela() {
  const janela = new BrowserWindow({
    width: 380,
    height: 600,
    minWidth: 340,
    minHeight: 520,
    title: "Calculadora",
    backgroundColor: "#101114",
    icon: process.platform === "linux" ? ICONE : undefined,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
    },
  });
  janela.removeMenu();

  // O título da janela fica "Calculadora", mesmo que a página tenha outro.
  janela.on("page-title-updated", (evento) => evento.preventDefault());

  // A calculadora não navega para lugar nenhum: link externo abre no navegador do sistema.
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
  janela.webContents.on("will-navigate", (evento, url) => {
    if (url !== janela.webContents.getURL()) evento.preventDefault();
  });

  janela.loadFile(PAGINA);
}

app.whenReady().then(() => {
  // A calculadora não usa câmera, microfone, localização nem nada parecido.
  session.defaultSession.setPermissionRequestHandler((_conteudo, _permissao, responder) => responder(false));

  criarJanela();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
