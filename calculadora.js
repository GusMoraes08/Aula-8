function calculadora(a, b, operacao) {
  var resultado;
  if (operacao === "+") {
    resultado = a + b;
  } else if (operacao === "-") {
    resultado = a - b;
  } else if (operacao === "*") {
    resultado = a * b;
  } else if (operacao === "/") {
    resultado = a / b;
  } else {
    return "Erro: operação inválida!";
  }
  return resultado;
}
var resultado = calculadora(10, 5, "*");
console.log("Resultado: " + resultado);