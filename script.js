async function loadBulbasaur() {
    const response =await fetch("https://pokeapi.co/api/v2/pokemon/1")
    let pokemon=await response.json()

    renderPokemon(pokemon)
}

 function renderPokemon(pokemon) {
    let container = document.getElementById("pokemonname");
    let types = pokemon.types[0].type.name;

    container.innerHTML = `
    <div class="pokemon-card ${type}">
        <h2>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
        <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
    </div>
    `;
 }
loadBulbasaur()
