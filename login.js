function login(usuario, senha) {
  const usuarioCorreto = "admin";
  const senhaCorreta = "1234";
  if (usuario === usuarioCorreto && senha === senhaCorreta) {
    return true;
  } else {
    return false;
  }
}
var usuarioDigitado = "admin";
var senhaDigitada = "1234";
if (login(usuarioDigitado, senhaDigitada)) {
  console.log("Acesso permitido");
} else {
  console.log("Usuário ou senha incorretos");
}