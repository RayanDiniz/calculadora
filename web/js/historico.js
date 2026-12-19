// Histórico das contas, guardado só no aparelho (localStorage). As mais novas ficam no fim.
const Historico = (() => {
  const CHAVE = "calculadora-historico";
  const LIMITE = 50;

  function ehItemValido(item) {
    return item && typeof item.conta === "string" && typeof item.resultado === "string";
  }

  function ler() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(salvo) ? salvo.filter(ehItemValido).slice(-LIMITE) : [];
    } catch (erro) {
      return [];
    }
  }

  function salvar(itens) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(itens.slice(-LIMITE)));
    } catch (erro) {
      // Sem armazenamento disponível: o histórico vale só enquanto a tela estiver aberta.
    }
  }

  function adicionar(conta, resultado) {
    const itens = ler();
    itens.push({ conta, resultado });
    salvar(itens);
  }

  function limpar() {
    salvar([]);
  }

  return { ler, adicionar, limpar, LIMITE };
})();

if (typeof module !== "undefined") module.exports = Historico;
