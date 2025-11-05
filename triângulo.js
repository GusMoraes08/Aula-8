function tipo_triangulo(a, b, c) {
  if (a < b + c && b < a + c && c < a + b) {
    if (a === b && b === c) {
      return "Equilátero";
    } else if (a === b || a === c || b === c) {
      return "Isósceles";
    } else {
      return "Escaleno";
    }
  } else {
    return "Não é triângulo";
  }
}
let resultado = tipo_triangulo(5, 5, 8);
console.log("Tipo de triângulo: " + resultado);