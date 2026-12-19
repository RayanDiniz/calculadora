// Janela do app de desktop (Linux e Windows). Abre a calculadora em tela inteira da pasta www
// (gerada por "npm run build" a partir do site).
const { app, BrowserWindow } = require("electron");
const path = require("node:path");

function criarJanela() {
  const janela = new BrowserWindow({
    width: 380,
    height: 600,
    minWidth: 340,
    minHeight: 520,
    title: "Calculadora",
    backgroundColor: "#101114",
    icon: path.join(__dirname, "..", "build", "icon.png"),
    autoHideMenuBar: true,
  });
  janela.removeMenu();
  janela.loadFile(path.join(__dirname, "..", "www", "index.html"));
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
