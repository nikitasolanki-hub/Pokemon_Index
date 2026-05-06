
// select html elemnt
const pokemonDetails = document.getElementById("pokemonDetails");

//Get id from URL

// const params = new URLSearchParams(window.location.search);

// const id = params.get("id");


const queryString = window.location.search;

const id = queryString.split("=")[1];

console.log(id);


// Function to get pokemon details
async function getPokemonDetails() {

    // API call
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    // Convert into JSON
    const pokemon = await response.json();

    // Show data on screen
    //Browser render the image 
    pokemonDetails.innerHTML = `
    

        <img src="${pokemon.sprites.front_default}" alt="">

        <h1>${pokemon.name}</h1>

        <p>
            <strong>Height:</strong> ${pokemon.height}
        </p>

        <p>
            <strong>Weight:</strong> ${pokemon.weight}
        </p>

        <p>
            <strong>Type:</strong> ${pokemon.types[0].type.name}
        </p>

        <p>
            <strong>Ability:</strong> ${pokemon.abilities[0].ability.name}
        </p>
    `;
}

// Call function
getPokemonDetails();