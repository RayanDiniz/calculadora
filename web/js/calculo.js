// Cálculo da calculadora, sem eval: lê a conta, respeita a ordem das operações
// (× e ÷ antes de + e −) e devolve o resultado arredondado para a tela.
// Não mexe na página, então também roda no Node (veja tests/calculo.test.cjs).
const Calculo = (() => {
  const SINAIS = { "+": "+", "-": "-", "−": "-", "*": "*", "×": "*", "/": "/", "÷": "/" };
  const NUMERO = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i;

  function ehSinal(caractere) {
    return Object.prototype.hasOwnProperty.call(SINAIS, caractere);
  }

  // Quebra "25+3×6−3" em [25, "+", 3, "*", 6, "-", 3].
  function separar(conta) {
    const partes = [];
    let resto = String(conta).replace(/\s+/g, "");
    while (resto.length > 0) {
      const esperaNumero = partes.length === 0 || typeof partes[partes.length - 1] === "string";
      if (esperaNumero) {
        let negativo = false;
        if (resto[0] === "-" || resto[0] === "−") {
          negativo = true;
          resto = resto.slice(1);
        }
        const achado = resto.match(NUMERO);
        if (!achado) throw new Error("Número esperado");
        partes.push((negativo ? -1 : 1) * Number(achado[0]));
        resto = resto.slice(achado[0].length);
      } else {
        if (!ehSinal(resto[0])) throw new Error("Sinal esperado");
        partes.push(SINAIS[resto[0]]);
        resto = resto.slice(1);
      }
    }
    if (partes.length === 0 || typeof partes[partes.length - 1] === "string") {
      throw new Error("Conta incompleta");
    }
    return partes;
  }

  function avaliar(conta) {
    const partes = separar(conta);
    // Primeiro × e ÷, da esquerda para a direita.
    const somas = [partes[0]];
    for (let i = 1; i < partes.length; i += 2) {
      const sinal = partes[i];
      const numero = partes[i + 1];
      if (sinal === "*") {
        somas[somas.length - 1] *= numero;
      } else if (sinal === "/") {
        if (numero === 0) throw new Error("Divisão por zero");
        somas[somas.length - 1] /= numero;
      } else {
        somas.push(sinal, numero);
      }
    }
    // Depois + e −.
    let total = somas[0];
    for (let i = 1; i < somas.length; i += 2) {
      total = somas[i] === "+" ? total + somas[i + 1] : total - somas[i + 1];
    }
    if (!Number.isFinite(total)) throw new Error("Resultado grande demais");
    return total;
  }

  // 0.1 + 0.2 vira 0.3, e não 0.30000000000000004.
  function formatar(numero) {
    const arredondado = Number.parseFloat(numero.toPrecision(12));
    return String(Object.is(arredondado, -0) ? 0 : arredondado);
  }

  return { avaliar, formatar, ehSinal };
})();

if (typeof module !== "undefined") module.exports = Calculo;
