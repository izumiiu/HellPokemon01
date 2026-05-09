import { useState } from 'react'
import { useEffect } from 'react';
import Header from './components/Header';
<<<<<<< HEAD

=======
import Pokemonsearch from './components/Pokemonsearch';
// import Getalldatapoke from './components/Getalldata';
import Showpokemoninfo from './components/Showpokemoninfo';
>>>>>>> my-new-branch

export interface Pokemoninfo{
    name:string;
    height:number;
    weight:number;
    sprites:string;
}


function App() {

<<<<<<< HEAD
  function getPokemonInfo(){

=======
  const [data, setData] = useState<Pokemoninfo | undefined>(undefined);

  const handleDataFromChild = (pokeInfo:Pokemoninfo) => {
      setData(pokeInfo);
>>>>>>> my-new-branch
  }

  return (
    <>
    <Header title='Pokemon information searcher'/>
    <hr />
<<<<<<< HEAD
    <form onSubmit={getPokemonInfo}>
      <label>PokemonName:</label>
      <input type="text" />
      <button type='submit'>submit</button>
    </form>
=======
    <Pokemonsearch onSendData={handleDataFromChild}/>
    <hr/>
    {data && <Showpokemoninfo pokemonInformation={data}/>}    
    <hr />
    {/* <Getalldatapoke/> */}

>>>>>>> my-new-branch

  
    </>
  );
}

export default App
