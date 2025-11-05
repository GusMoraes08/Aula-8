function verifica_idade(idade) {
  if (idade < 18) {
    return "Menor de idade";
  } else if (idade < 60) {
    return "Adulto";
  } else {
    return "Idoso";
  }
}
var idade = 45;
var resultado = verifica_idade(idade);
console.log("Classificação: " + resultado);