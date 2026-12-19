// Copia o site para a pasta www, que é a que vai dentro dos apps (Android, Linux e Windows).
// No app, o <html> ganha a classe "app", que deixa a calculadora em tela inteira (veja style.css).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const arquivos = ["main.js", "style.css"];

rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const arquivo of arquivos) cpSync(arquivo, `www/${arquivo}`);

const html = readFileSync("index.html", "utf8");
if (!html.includes('<html lang="pt-br">')) throw new Error("index.html: não achei a tag <html lang=\"pt-br\">");
writeFileSync(
  "www/index.html",
  html.replace("<html lang=\"pt-br\">", "<html lang=\"pt-br\" class=\"app\">").replace("<title>CalculadoraJS</title>", "<title>Calculadora</title>")
);

console.log(`Copiados para www/: index.html (modo app), ${arquivos.join(", ")}`);
