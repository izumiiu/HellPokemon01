import { useState } from 'react'
import Header from './components/Header';
import Pokemonsearch from './components/Pokemonsearch';
import Getalldatapoke from './components/Getalldata';
import Showpokemoninfo from './components/Showpokemoninfo';


function App() {

  return (
    <>
    <Header/>
    <hr />
    <Pokemonsearch/>
    <hr/>
    <Showpokemoninfo/>
    <hr />
    <Getalldatapoke/>


    </>
  );
}

export default App
