function maior3(a, b, c) {
  var maior;
  if (a >= b && a >= c) {
    maior = a;
  } else if (b >= a && b >= c) {
    maior = b;
  } else {
    maior = c;
  }
  return maior;
}
var resultado = maior3(8, 15, 10);
console.log("O maior número é: " + resultado);