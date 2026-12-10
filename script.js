let currentId = 1;  //aktuelle Pokemon ID startet bei 1
let limit =40;      //wie viele Pokemon pro click geladen werden sollen
let allPokemons = []; //array um alle geladenen Pokemon zu speichern

async function loadMore() {  //funktion um mehr Pokemon zu laden
    const container = document.getElementById("pokemonname");  //container element in dem die Pokemon angezeigt werden
    container.innerHTML = ""; //container wird geleert bevor neue Pokemon hinzugefügt werden
    
    for (let i = 0; i < limit; i++) {   //schleife läuft limit mal und lädt jedes mal ein neues pokemon
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${currentId}`);   //holt die Daten von der API für das aktuelle Pokemon
        let pokemon = await response.json();  //anwort wird in ein Java Script Objekt umgewandelt 
        allPokemons.push(pokemon);  //das geladene Pokemon wird im Array gespeichert
        renderPokemon(pokemon);  //function wird aufgerufen um das Pokemon anzuzeigen
        currentId++;
    }
}
 function renderPokemon(pokemon) {
    let container = document.getElementById("pokemonname");
    let index = allPokemons.length  - 1;
    let mainType = pokemon.types[0]?.type?.name || "default";
    let types = "";
    for (let i = 0; i < pokemon.types.length; i++) {
        types += pokemon.types[i].type.name;
        if (i < pokemon.types.length - 1) {
            types += ", ";
        }
    }
     container.innerHTML += getPokemonCardTemplate(pokemon,mainType, types, index);
}

function openOverlay(index) {
    let overlay = document.getElementById("pokemonoverlay");
    let content = document.getElementById("overlayContent");
    overlay.classList.remove("done");

    let pokemon = allPokemons[index];
    content.innerHTML = getDialogInnerHTML(pokemon,index);
 }

function closeOverlay() {
   let overlay = document.getElementById("pokemonoverlay");
   overlay.classList.add("done");
}

function nextPokemon(index) {
    let nextIndex = (index +1) % allPokemons.length;
    openOverlay(nextIndex);
}

function prevPokemon(index) {
    let prevIndex = (index -1 + allPokemons.length) % allPokemons.length;
    openOverlay(prevIndex);
}


let overlay = document.getElementById("pokemonoverlay");
overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
        closeOverlay();
    }
});

async function searchPkmn() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const container = document.getElementById("pokemonname");
    if (search.length >= 1) {
        const filteredResults = allPokemons.filter((pokemon) => pokemon.name.includes(search));
        if (filteredResults.length !== 0) {
           container.innerHTML = "";
           for (let i = 0; i < filteredResults.length; i++) {
            let pokemon = filteredResults[i];
            let mainType = pokemon.types[0]?.type?.name || "default";
            let types = "";
            for (let j = 0; j < pokemon.types.length; j++) {
                types += pokemon.types[j].type.name;
                if (j < pokemon.types.length - 1) {
                    types += ", ";
                }
            }
            container.innerHTML += getPokemonCardTemplate(pokemon, mainType, types, i);
           }
        
        } else {
            container.innerHTML = `<p class="message">No Pokemon results for <span>${search}</span>...Try to find another Pokemon.</p>`;
        }
    } else {
        container.innerHTML = "";
        allPokemons = [];
        currentId = 1;
        document.getElementById("searchInput").value = "";
        loadMore();
    }
}
