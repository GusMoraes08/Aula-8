function comprarAcoes(codigo, valor, quantidade) {
  let total = valor * quantidade;
  console.log(`Ação: ${codigo} | Quantidade: ${quantidade} | Total da compra: R$ ${total.toFixed(2)}`);
  return total;
}
comprarAcoes("PETR4", 37.50, 10);
comprarAcoes("VALE3", 62.30, 5);
comprarAcoes("ITUB4", 29.80, 20);