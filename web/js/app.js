// Tela da calculadora: liga os botões e o teclado ao cálculo (calculo.js) e ao histórico (historico.js).
(() => {
  const tela = document.getElementById("tela");
  const teclas = document.querySelector(".teclas");
  const lista = document.getElementById("historico-lista");
  const botaoLimpar = document.getElementById("limpar-historico");

  const ERRO = "Erro";
  const SINAIS = "+−×÷";
  let acabouDeCalcular = false;

  // Na tela o menos de um resultado negativo aparece como o sinal da tecla (−).
  const paraTela = (resultado) => resultado.replace(/^-/, "−");
  const vazia = () => tela.value === "0" || tela.value === ERRO;
  const ultimoEhSinal = () => SINAIS.includes(tela.value.slice(-1));
  // Número que está sendo digitado agora (o trecho depois do último sinal).
  const numeroAtual = () => tela.value.split(/[+−×÷]/).pop();

  function digitar(numero) {
    if (vazia() || acabouDeCalcular) {
      tela.value = numero;
    } else {
      tela.value += numero;
    }
    acabouDeCalcular = false;
  }

  function colocarSinal(sinal) {
    acabouDeCalcular = false;
    if (vazia()) {
      // Começar com menos deixa fazer conta com número negativo.
      if (sinal === "−") tela.value = "−";
      return;
    }
    if (tela.value === "−") return;
    if (ultimoEhSinal()) {
      // Dois sinais seguidos: troca o último pelo novo.
      tela.value = tela.value.slice(0, -1) + sinal;
    } else {
      tela.value += sinal;
    }
  }

  function colocarPonto() {
    if (tela.value === ERRO || acabouDeCalcular) tela.value = "0";
    acabouDeCalcular = false;
    // Cada número aceita um ponto só.
    if (numeroAtual().includes(".")) return;
    if (numeroAtual() === "" || numeroAtual() === "−") tela.value += "0";
    tela.value += ".";
  }

  function apagar() {
    acabouDeCalcular = false;
    if (tela.value.length <= 1 || vazia()) {
      tela.value = "0";
    } else {
      tela.value = tela.value.slice(0, -1);
    }
  }

  function limparTela() {
    acabouDeCalcular = false;
    tela.value = "0";
  }

  function calcular() {
    const conta = tela.value;
    if (vazia()) return;
    try {
      const resultado = Calculo.formatar(Calculo.avaliar(conta));
      tela.value = paraTela(resultado);
      if (conta !== resultado) {
        Historico.adicionar(conta, resultado);
        mostrarHistorico();
      }
    } catch (erro) {
      tela.value = ERRO;
    }
    acabouDeCalcular = true;
  }

  // ---------- Histórico ----------
  function mostrarHistorico() {
    const itens = Historico.ler();
    lista.replaceChildren();
    if (itens.length === 0) {
      const vazio = document.createElement("li");
      vazio.className = "vazio";
      vazio.textContent = "As contas que você fizer aparecem aqui.";
      lista.appendChild(vazio);
      return;
    }
    for (const item of itens) {
      const linha = document.createElement("li");
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "item-historico";
      botao.dataset.resultado = item.resultado;
      const conta = document.createElement("span");
      conta.className = "conta";
      conta.textContent = item.conta;
      const resultado = document.createElement("span");
      resultado.className = "resultado";
      resultado.textContent = "= " + paraTela(item.resultado);
      botao.append(conta, resultado);
      linha.appendChild(botao);
      lista.appendChild(linha);
    }
    rolarHistoricoParaOFim();
  }

  // As contas mais novas ficam embaixo, então a lista começa rolada até o fim.
  function rolarHistoricoParaOFim() {
    lista.scrollTop = lista.scrollHeight;
  }

  // Tocar numa conta do histórico coloca o resultado dela na tela.
  lista.addEventListener("click", (evento) => {
    const item = evento.target.closest(".item-historico");
    if (!item) return;
    tela.value = paraTela(item.dataset.resultado);
    acabouDeCalcular = true;
  });

  botaoLimpar.addEventListener("click", () => {
    Historico.limpar();
    mostrarHistorico();
  });

  // ---------- Botões ----------
  const acoes = { limpar: limparTela, apagar, ponto: colocarPonto, igual: calcular };

  teclas.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button");
    if (!botao) return;
    if (botao.dataset.numero) digitar(botao.dataset.numero);
    else if (botao.dataset.sinal) colocarSinal(botao.dataset.sinal);
    else if (acoes[botao.dataset.acao]) acoes[botao.dataset.acao]();
  });

  // ---------- Teclado (útil no computador) ----------
  const teclasDeSinal = { "+": "+", "-": "−", "*": "×", x: "×", "/": "÷" };

  document.addEventListener("keydown", (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
    const tecla = evento.key;
    if (/^[0-9]$/.test(tecla)) digitar(tecla);
    else if (teclasDeSinal[tecla]) colocarSinal(teclasDeSinal[tecla]);
    else if (tecla === "." || tecla === ",") colocarPonto();
    else if (tecla === "Enter" || tecla === "=") calcular();
    else if (tecla === "Backspace") apagar();
    else if (tecla === "Escape" || tecla === "Delete") limparTela();
    else return;
    evento.preventDefault();
  });

  mostrarHistorico();
  window.addEventListener("load", rolarHistoricoParaOFim);
  window.addEventListener("resize", rolarHistoricoParaOFim);
})();
