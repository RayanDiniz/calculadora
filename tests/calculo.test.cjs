// Testes do cálculo e do histórico. Rode com: npm test
const { test } = require("node:test");
const assert = require("node:assert/strict");
const Calculo = require("../web/js/calculo.js");

const conta = (texto) => Calculo.formatar(Calculo.avaliar(texto));

test("respeita a ordem das operações", () => {
  assert.equal(conta("25+3×6−3"), "40");
  assert.equal(conta("7+5×2"), "17");
  assert.equal(conta("8−2÷2"), "7");
  assert.equal(conta("2×3+4×5"), "26");
});

test("aceita os sinais da tela e os do teclado", () => {
  assert.equal(conta("9÷2"), "4.5");
  assert.equal(conta("9/2"), "4.5");
  assert.equal(conta("3*4-1"), "11");
});

test("números decimais e negativos", () => {
  assert.equal(conta("1.5÷3"), "0.5");
  assert.equal(conta(".5+.5"), "1");
  assert.equal(conta("−2−3"), "-5");
  assert.equal(conta("-2×−3"), "6");
  assert.equal(conta("3−5"), "-2");
});

test("arredonda o erro de ponto flutuante", () => {
  assert.equal(conta("0.1+0.2"), "0.3");
  assert.equal(conta("1÷3"), "0.333333333333");
  assert.equal(conta("19.90+7.50"), "27.4");
});

test("continua uma conta a partir de um resultado grande ou pequeno", () => {
  assert.equal(conta("1e+21×2"), "2e+21");
  assert.equal(conta("1e-7+1e-7"), "2e-7");
});

test("contas inválidas dão erro", () => {
  for (const ruim of ["5+", "+", "", "5++3", "1..2", "2÷0", "abc", "alert(1)", "5+3;1"]) {
    assert.throws(() => Calculo.avaliar(ruim), `deveria recusar: ${ruim}`);
  }
});

test("histórico guarda, limita a 50 e ignora dados estranhos", () => {
  const memoria = {};
  global.localStorage = {
    getItem: (chave) => (chave in memoria ? memoria[chave] : null),
    setItem: (chave, valor) => { memoria[chave] = String(valor); },
  };
  const Historico = require("../web/js/historico.js");
  Historico.limpar();
  for (let i = 1; i <= 60; i++) Historico.adicionar(`${i}+0`, String(i));
  const itens = Historico.ler();
  assert.equal(itens.length, 50);
  assert.deepEqual(itens.at(-1), { conta: "60+0", resultado: "60" });

  memoria["calculadora-historico"] = JSON.stringify([{ conta: "1+1", resultado: "2" }, { conta: 5 }, "lixo"]);
  assert.deepEqual(Historico.ler(), [{ conta: "1+1", resultado: "2" }]);
  memoria["calculadora-historico"] = "não é json";
  assert.deepEqual(Historico.ler(), []);
});
