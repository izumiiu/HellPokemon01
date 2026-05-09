
import { type Pokemoninfo } from "../App";

interface FinalPokeInfo{
    pokemonInformation:Pokemoninfo;
}


export default function Showpokemoninfo({pokemonInformation}:FinalPokeInfo){

    return (
        <>
        <img src={pokemonInformation.sprites} alt={pokemonInformation.name} />
        <div>
            <h3>name: {pokemonInformation.name}</h3>
            <h3>weight: {pokemonInformation.weight}</h3>
            <h3>height: {pokemonInformation.height}</h3>
        </div>

        </>
    );
}