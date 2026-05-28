let btn = document.getElementById("btnRevelar");
let img = document.getElementById("imgPokemon");
let nome = document.getElementById("nomePokemon");
let tipo = document.getElementById("tipoPokemon");
let input = document.getElementById("inputPokemon");

let pokemonCerto = "pikachu";

btn.addEventListener("click", function() {


  img.classList.remove("silhueta");

  nome.innerText = "Pikachu";
  tipo.innerText = "Elétrico";

  let resposta = input.value.toLowerCase();

  if (resposta === pokemonCerto) {
    alert("Acertou ");
  } else {
    alert("Errou ");
  }

});