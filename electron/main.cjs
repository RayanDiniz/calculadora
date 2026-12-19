// Janela do app de desktop (Linux e Windows). Abre o mesmo index.html do site.
const { app, BrowserWindow } = require("electron");
const path = require("node:path");

function criarJanela() {
  const janela = new BrowserWindow({
    width: 380,
    height: 600,
    minWidth: 340,
    minHeight: 520,
    title: "Calculadora",
    backgroundColor: "#280528",
    autoHideMenuBar: true,
  });
  janela.removeMenu();
  janela.loadFile(path.join(__dirname, "..", "index.html"));
}

app.whenReady().then(() => {
  criarJanela();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
