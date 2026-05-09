import { useState, type FormEvent } from "react";
import { useEffect } from "react";

export default function Pokemonsearch() {
  const [pokeName, setPokename] = useState<string>("");
  const [finalPokeName, setFinalPokeName] = useState<string>("");
  const [pokemonStats, setPokemonStats] = useState();

  useEffect(() => {
    if (!finalPokeName) return;

    async function fetchPokemon() {
      const pokeInfo = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${finalPokeName.toLowerCase()}`,
      );
      const mainPokeInfo = await pokeInfo.json();
      console.log(mainPokeInfo);
    }

    fetchPokemon();
  }, [finalPokeName]); //  จะรันทุกครั้งที่ finalPokeName เปลี่ยนจริงๆ

  function getPokedata(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFinalPokeName(pokeName);
  }

  return (
    <>
      <div>
        <form onSubmit={getPokedata}>
          <label>Enter pokemon name:</label>
          <input
            type="text"
            value={pokeName}
            onChange={(e) => {
              setPokename(e.target.value);
            }}
          />
          <button type="submit">submit</button>
        </form>
      </div>
    </>
  );
}
