import useFetch from "../hooks/useFetch";

function Pokemon() {
  const {pokemones,traerPokemones,setBuscar} = useFetch()

  function handleSubmit(event) {
    event.preventDefault()
  }
  return (
    <form onSubmit={event => handleSubmit(event)}>
      <input type="text" placeholder="ingrese un pokemon" onChange={event => setBuscar(event.target.value)}/>
      <button onClick={traerPokemones} >click me</button>
      {pokemones ?
        <>
          <h3>{pokemones.name}</h3>
          <img src={pokemones.sprites.front_shiny} alt="" />
          <p>{ pokemones.abilities[0].ability.name }</p>
        </>
        :
        <>cargando...</>}
    </form>
  );
}

export default Pokemon;
