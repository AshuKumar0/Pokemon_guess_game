let correctName = "";
let randomInt = getRandomInteger(1, 100);
fetchPokemonData(randomInt);

async function fetchPokemonData(pokemon) {
  const loadingSpinner = document.getElementById("loadingSpinner");
  const pokemonImage = document.getElementById("pokemonImage");
  loadingSpinner.style.display = "block";
  pokemonImage.style.display = "none";

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemon}`
  );
  const data = await response.json();

  document.getElementById("pokemonImage").src = data.sprites.front_default;
  correctName = data.name.toLowerCase();

  loadingSpinner.style.display = "none";
  pokemonImage.style.display = "block";
}
function getRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getPokemon() {
  let randomInt = getRandomInteger(1, 100);
  fetchPokemonData(randomInt);
  resultMessage.textContent=" ";
  document.getElementById("pokemonImage").style.filter = "blur(5px)";
}

function checkGuess() {
  const guessInput = document.getElementById("guessInput");
  const guess = guessInput.value.toLowerCase();
  const resultMessage = document.getElementById("resultMessage");
  const pokemonImage = document.getElementById("pokemonImage");

  if (guess === correctName) {
    pokemonImage.style.filter = "none";
    resultMessage.textContent = `Correct! It's ${correctName.charAt(0).toUpperCase() + correctName.slice(1)}!`;
    resultMessage.style.color = "green";

    guessInput.value = "";

    setTimeout(getPokemon, 2000);
  } else {
    resultMessage.textContent = "Incorrect! Try again.";
    resultMessage.style.color = "red";
  }
}