const outputDisplay = document.getElementById("tela");
// Na tela aparecem ×, ÷ e −; na hora de calcular eles viram *, / e -.
const operadores = "+-*/×÷−";

function telaVazia() {
  return outputDisplay.value == '0' || outputDisplay.value == 'Syntax error';
}

// Número que está sendo digitado agora (o trecho depois do último sinal).
function numeroAtual() {
  return outputDisplay.value.match(/[\d.]*$/)[0];
}

function ultimoEhOperador() {
  return operadores.includes(outputDisplay.value.slice(-1));
}

function display(eId) {
  if (telaVazia()) {
    outputDisplay.value = eId.textContent;
  } else {
    outputDisplay.value += eId.textContent;
  }
}

function tcClear() {
  outputDisplay.value = '0';
}

function backSpace() {
  if (outputDisplay.value.length == 1 || telaVazia()) {
    outputDisplay.value = '0';
  } else {
    outputDisplay.value = outputDisplay.value.substring(0, outputDisplay.value.length - 1);
  }
}

function setOperator(eId) {
  if (telaVazia()) {
    outputDisplay.value = '0';
  } else if (ultimoEhOperador()) {
    // Dois sinais seguidos: troca o último pelo novo em vez de juntar os dois.
    outputDisplay.value = outputDisplay.value.slice(0, -1) + eId.textContent;
  } else {
    outputDisplay.value += eId.textContent;
  }
}

function setDecimal(eId) {
  if (outputDisplay.value == 'Syntax error') {
    outputDisplay.value = '0';
  }
  // Cada número aceita um ponto só.
  if (numeroAtual().includes('.')) return;
  if (numeroAtual() == '') {
    outputDisplay.value += '0';
  }
  outputDisplay.value += eId.textContent;
}

function paraJavaScript(conta) {
  return conta.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
}

function calculate() {
  try {
    if (outputDisplay.value != '') {
      const conta = outputDisplay.value;
      const calculateResult = eval(paraJavaScript(conta));
      outputDisplay.value = calculateResult;
      if (conta != String(calculateResult)) {
        guardarNoHistorico(conta, String(calculateResult));
      }
    }
  } catch (err) {
    outputDisplay.value = 'Syntax error';
  }
}

// ---------- Histórico ----------
// As contas ficam guardadas no próprio aparelho (localStorage), as mais novas embaixo.
const CHAVE_HISTORICO = 'calculadora-historico';
const LIMITE_HISTORICO = 50;
const listaHistorico = document.getElementById("historico-lista");

function lerHistorico() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_HISTORICO));
    return Array.isArray(salvo) ? salvo : [];
  } catch (err) {
    return [];
  }
}

function salvarHistorico(itens) {
  try {
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(itens));
  } catch (err) {
    // Sem armazenamento disponível: o histórico vale só enquanto a tela estiver aberta.
  }
}

function guardarNoHistorico(conta, resultado) {
  const itens = lerHistorico();
  itens.push({ conta, resultado });
  salvarHistorico(itens.slice(-LIMITE_HISTORICO));
  mostrarHistorico();
}

function limparHistorico() {
  salvarHistorico([]);
  mostrarHistorico();
}

// Tocar numa conta do histórico coloca o resultado dela na tela.
function usarDoHistorico(resultado) {
  outputDisplay.value = resultado;
}

function mostrarHistorico() {
  if (!listaHistorico) return;
  const itens = lerHistorico();
  listaHistorico.textContent = '';
  if (itens.length == 0) {
    const vazio = document.createElement('li');
    vazio.className = 'vazio';
    vazio.textContent = 'As contas que você fizer aparecem aqui.';
    listaHistorico.appendChild(vazio);
    return;
  }
  for (const item of itens) {
    const linha = document.createElement('li');
    const botao = document.createElement('button');
    botao.className = 'item-historico';
    botao.onclick = () => usarDoHistorico(item.resultado);
    const conta = document.createElement('span');
    conta.className = 'conta';
    conta.textContent = item.conta;
    const resultado = document.createElement('span');
    resultado.className = 'resultado';
    resultado.textContent = '= ' + item.resultado;
    botao.append(conta, resultado);
    linha.appendChild(botao);
    listaHistorico.appendChild(linha);
  }
  rolarHistoricoParaOFim();
}

// As contas mais novas ficam embaixo, então a lista começa rolada até o fim.
function rolarHistoricoParaOFim() {
  if (listaHistorico) listaHistorico.scrollTop = listaHistorico.scrollHeight;
}

mostrarHistorico();
window.addEventListener('load', rolarHistoricoParaOFim);
window.addEventListener('resize', rolarHistoricoParaOFim);
