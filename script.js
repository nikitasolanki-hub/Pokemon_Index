//alert("JS connected");

//Represents entire HTML page and HTML element find by Id which is in html 
const pokemonList = document.getElementById("pokemonList");

// create function using (.then)and (.catch)
// fetch always return a promise
//using async/await cause cleaner,easier to read, modern approach
async function getPokemons() {
    //Api call 
    const response = await fetch("https://pokeapi.co/api/v2/pokemon");
    //store raw api response
    const data = await response.json();

    const pokemons = data.results;
// result in array loop for many array list
//without it only 1 pokemon show 
    for (let i = 0; i < pokemons.length; i++) {
        const pokemon = pokemons[i];

        // Sends request to that URL.Wait until response comes.then store api response.
        const pokemonResponse = await fetch(pokemon.url);
        const pokemonData = await pokemonResponse.json();
           
        // Creates new HTML element dynamically.
        const card = document.createElement("div");
        //for css 
        card.classList.add("card");

        // Backticks allow multiline HTML.
        // img url geting from api . Browser downloads and shows image.
        // Creates details page link.
        card.innerHTML = `
            <div class="img-box">
            <img 
                src="${pokemonData.sprites.other['official-artwork'].front_default}" 
                alt="${pokemon.name}">
            </div>

            <h2>${pokemon.name}</h2>

            <a href="details.html?id=${pokemonData.id}">
               View Details
            </a> `;

        pokemonList.appendChild(card);
    }
}

getPokemons();




// Flow of execution => 
// Start 

// Call API
// Get Pokémon list
// Loop through Pokémon
// Fetch individual details
// Create card
// Insert HTML
// Show on screen