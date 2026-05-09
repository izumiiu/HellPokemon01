import { useState } from 'react'
import { useEffect } from 'react';
import Header from './components/Header';
import Pokemonsearch from './components/Pokemonsearch';
// import Getalldatapoke from './components/Getalldata';
import Showpokemoninfo from './components/Showpokemoninfo';

export interface Pokemoninfo{
    name:string;
    height:number;
    weight:number;
    sprites:string;
}


function App() {

  const [data, setData] = useState<Pokemoninfo | undefined>(undefined);

  const handleDataFromChild = (pokeInfo:Pokemoninfo) => {
      setData(pokeInfo);
  }

  return (
    <>
    <Header title='Pokemon information searcher'/>
    <hr />
    <Pokemonsearch onSendData={handleDataFromChild}/>
    <hr/>
    {data && <Showpokemoninfo pokemonInformation={data}/>}    
    <hr />
    {/* <Getalldatapoke/> */}

  
    </>
  );
}

export default App
