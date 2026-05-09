import { useState } from 'react'
import { useEffect } from 'react';
import Header from './components/Header';



function App() {

  function getPokemonInfo(){

  }

  return (
    <>
    <Header title='Pokemon information searcher'/>
    <hr />
    <form onSubmit={getPokemonInfo}>
      <label>PokemonName:</label>
      <input type="text" />
      <button type='submit'>submit</button>
    </form>

  
    </>
  );
}

export default App
