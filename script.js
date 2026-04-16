let currentId = 1;  //aktuelle Pokemon ID startet bei 1
let limit =40;      //wie viele Pokemon pro click geladen werden sollen
let allPokemons = []; //array um alle geladenen Pokemon zu speichern

async function loadMore() {  //funktion um mehr Pokemon zu laden
    for (let i = 0; i < limit; i++) {   //schleife läuft limit mal und lädt jedes mal ein neues pokemon
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${currentId}`);   //holt die Daten von der API für das aktuelle Pokemon
        let pokemon = await response.json();  //anwort wird in ein Java Script Objekt umgewandelt 
        renderPokemon(pokemon);  //function wird aufgerufen um das Pokemon anzuzeigen
        currentId++;
    }
}


 function renderPokemon(pokemon) {
    let container = document.getElementById("pokemonname");
    let mainType = pokemon.types[0]?.type?.name || "default";
    let types = "";
    for (let i = 0; i < pokemon.types.length; i++) {
        types += pokemon.types[i].type.name;
        if (i <pokemon.types.length - 1) {
            types += ",";
        }
    }

    container.innerHTML += `
    <div class ="pokemon-card ${mainType}" onclick ="openOverlay(${pokemon.id})">
        <h2>#${pokemon.id} ${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
        <img src="${pokemon.sprites.other['official-artwork'].front_default}">
        <p>Type: ${types}</p>
    </div>
    `;
 }
loadMore()

function openOverlay(id) {
    console.log("CLICK", id);
    let overlay = document.getElementById("pokemonoverlay");
    let content = document.getElementById("overlayContent");
    overlay.classList.remove("done");

  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(response => response.json())
    .then(pokemon => {
        content.innerHTML = getDialogInnerHTML(pokemon);
    });



  function getDialogInnerHTML(pokemon) {
    return `
    <div class="overlay-box">
     <span class="close-btn" onclick="closeOverlay()">X</span>
     <div class="img-navigation">
      <img src="./assets/left.png" class="arrow" onclick="prevPokemon(${pokemon.id})">
      <img class="pokemon-img" src="${pokemon.sprites.other['official-artwork'].front_default}">
      <img src="./assets/right.png" class="arrow" onclick="nextPokemon(${pokemon.id})">
      </div> 

    <h2>#${pokemon.id} ${pokemon.name}</h2>

    <p><b>Height:</b> ${pokemon.height}</p>
    <p><b>Weight:</b> ${pokemon.weight}</p>
    <p><b>Type:</b> ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    <p><b>Abilities:</b> ${pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
    `;
 }
}
function closeOverlay() {
    console.log("CLOSE");
let overlay = document.getElementById("pokemonoverlay");
overlay.classList.add("done");
}

function nextPokemon(id) {
    openOverlay(id + 1);
}

function prevPokemon(id) {
    openOverlay(id -1);
}

let overlay = document.getElementById("pokemonoverlay");
overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
        closeOverlay();
    }
});

function searchPokemon() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("pokemon-card");
    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].innerText.toLowerCase();
        if (name.includes(search)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

