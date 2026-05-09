
// import { useState, type FormEvent } from "react";
// import { useEffect } from "react";



// export default function Getalldatapoke(){
    

//     const [allPokeData, setPokeData] = useState<Object[]>([]);


//     useEffect(() => {
//         console.log(allPokeData);
//     }, [allPokeData]);

//     async function getAllData(e:FormEvent<HTMLFormElement>){
//         e.preventDefault();
//             const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0');
//             const pokeInfo = await response.json();
//             console.log(pokeInfo);
//             setPokeData(pokeInfo.results);
//     }

//     function showAllData(e:FormEvent<HTMLFormElement>){
//         e.preventDefault();
//         allPokeData.forEach((info) => {
//             console.log(info);
//         });

//     }



//     return (
//         <>
//             <form onSubmit={getAllData}>
//                 <button type="submit">fetch data</button>
//             </form>
//             <form onSubmit={showAllData}>
//                 <button type="submit">show all data</button>
//             </form>
//         </>
//     );
// }