function maior(a, b) {
  if (a > b) {
    console.log("O maior número é: " + a);
  } else if (b > a) {
    console.log("O maior número é: " + b);
  } else {
    console.log("Os dois números são iguais.");
  }
}
maior(10, 7);
function verificarMedia(nota1, nota2) {
  var media = (nota1 + nota2) / 2;
  if (media >= 6) {
    console.log("Aprovado");
  } else {
    console.log("Reprovado");
  }
}
verificarMedia(8, 5);