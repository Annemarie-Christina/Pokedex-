async function fetchDataJason() {
    const response =await fetch("https://pokeapi.co/api/v2/pokemon/1")
    let responseAsJson=await response.json()
    console.log(responseAsJson)
}
fetchDataJason()
 function renderName () {
    document.getElementById("pokemonname").innerHTML = "bulbasaur";
 }
renderName()


