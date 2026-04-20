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

