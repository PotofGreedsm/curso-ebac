const form = document.querySelector("#formulario");
const mensagem = document.querySelector("#mensagem");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const a = Number(document.querySelector("#campoA").value);
  const b = Number(document.querySelector("#campoB").value);

  if (b > a) {
    mensagem.textContent = "Formulário válido! B é maior que A.";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "Formulário inválido: B precisa ser maior que A.";
    mensagem.style.color = "red";
  }
});