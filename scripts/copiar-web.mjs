// Copia o site para a pasta www, que é a que vai dentro dos apps (Android, Linux e Windows).
// O visual é o mesmo do site; no app o título da janela fica só "Calculadora".
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const arquivos = ["main.js", "style.css"];

rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const arquivo of arquivos) cpSync(arquivo, `www/${arquivo}`);

const html = readFileSync("index.html", "utf8")
  .replace("<title>Calculadora ZinidTech</title>", "<title>Calculadora</title>")
  .replace(/\s*<link rel="icon"[^>]*>/, "");
writeFileSync("www/index.html", html);

console.log(`Copiados para www/: index.html, ${arquivos.join(", ")}`);
