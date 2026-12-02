import {  useState } from "react";


export default function useFetch() {

  const [pokemones, setPokemones] = useState(null)
  const [buscar, setBuscar] = useState(null)

async function traerPokemones() {
  try {
    const traerPokemon= await fetch(
      `https://pokeapi.co/api/v2/pokemon/${buscar}`,
    );
    const pokemon = await traerPokemon.json();
    console.log(pokemon);
    setPokemones(pokemon)
  } catch (error) {
    console.log("Hubo un error", error);
  }
}
  return {
  traerPokemones, pokemones, setPokemones, setBuscar
}
}
