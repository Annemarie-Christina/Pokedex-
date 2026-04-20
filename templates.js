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
loadMore();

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