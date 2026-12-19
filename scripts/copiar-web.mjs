// Copia os arquivos do site para a pasta www, que é a que o Capacitor coloca dentro do app.
import { cpSync, mkdirSync, rmSync } from "node:fs";

const arquivos = ["index.html", "main.js", "style.css"];

rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const arquivo of arquivos) cpSync(arquivo, `www/${arquivo}`);
console.log(`Copiados para www/: ${arquivos.join(", ")}`);
