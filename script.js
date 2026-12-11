let feitos = 0;
let restantes = 10;
let soma = 0;
let anterior = 0;

function lancarDado() {
  // Math.random() dá um valor entre 0 e 0,999...; vezes 6 fica entre 0 e 5,999...
  // Math.floor() tira as casas decimais (0 a 5) e o + 1 passa para 1 a 6.
  let numero = Math.floor(Math.random() * 6) + 1;

  feitos++;
  restantes--;
  soma = soma + numero;

  // Média arredondada a uma casa decimal.
  let media = Math.round(soma / feitos * 10) / 10;

  // Um número é par quando o resto da divisão por 2 é 0.
  let parImpar = "Ímpar";
  if (numero % 2 == 0) {
    parImpar = "Par";
  }

  let diferenca = "-";
  if (feitos > 1) {
    diferenca = numero - anterior;
  }
  anterior = numero;

  document.getElementById("dado").textContent = numero;
  document.getElementById("feitos").textContent = feitos;
  document.getElementById("restantes").textContent = restantes;
  document.getElementById("soma").textContent = soma;
  document.getElementById("media").textContent = media;
  document.getElementById("diferenca").textContent = diferenca;
  document.getElementById("parImpar").textContent = parImpar;

  if (restantes == 0) {
    document.getElementById("botaoLancar").disabled = true;
    document.getElementById("mensagem").textContent = "Acabaram os lançamentos. Carrega em Recomeçar para jogar outra vez.";
  } else {
    document.getElementById("mensagem").textContent = "Saiu o número " + numero + ".";
  }
}

function recomecar() {
  feitos = 0;
  restantes = 10;
  soma = 0;
  anterior = 0;

  document.getElementById("dado").textContent = "?";
  document.getElementById("feitos").textContent = feitos;
  document.getElementById("restantes").textContent = restantes;
  document.getElementById("soma").textContent = soma;
  document.getElementById("media").textContent = 0;
  document.getElementById("diferenca").textContent = "-";
  document.getElementById("parImpar").textContent = "-";
  document.getElementById("mensagem").textContent = "Ainda não lançaste o dado.";
  document.getElementById("botaoLancar").disabled = false;
}
