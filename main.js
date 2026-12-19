const outputDisplay = document.getElementById("tela");
const operadores = "+-*/";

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

function calculate() {
  try {
    if (outputDisplay.value != '') {
      const calculateResult = eval(outputDisplay.value);
      outputDisplay.value = calculateResult;
    }
  } catch (err) {
    outputDisplay.value = 'Syntax error';
  }
}
