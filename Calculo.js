function calcula_imc(peso, altura) {
  var imc = peso / (altura * altura);
  var classificacao;
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else {
    classificacao = "Obesidade";
  }
  return "IMC: " + imc.toFixed(2) + " - " + classificacao;
}
var resultado = calcula_imc(70, 1.75);
console.log(resultado);