'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getRandomCocktailID } from "@/lib/api/cocktail";
import { api } from "@/lib/api/axios";
import { Cocktail } from "@/components/Cocktail";
import { CocktailT, CocktailVector } from "@/types";
import "./globals.css";

const Home = () => {
  const router = useRouter();

  const [cocktails, setCocktails] = useState<CocktailT[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [name, setName] = useState<string>("");
  const [finalName, setFinalName] = useState<string>("margarita");

  const fetchCocktails = async (search: string) => {
    setLoading(true);
    await api
      .get(`search.php?s=${search}`)
      .then((e) => setCocktails(e.data.drinks))
      .catch((e) => {
        setError(`Error al obtener los datos: ${e}`);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCocktails(finalName);
  }, [finalName]);

  return (
    <div className="container">
      <h1>Cocktail Thing</h1>
      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button
        onClick={() => {
          if(name != "") {
            setFinalName(name);
          } else {
            setFinalName("margarita");
          }
        }}
      >
        Search
      </button>
      <button onClick={async ()=>{
        router.push(await getRandomCocktailID());
      }}>Dime algo bonito</button>
      {loading && <h2>Loading...</h2>}
      {error && <h3>Error: {error}</h3>}
      {!loading && cocktails?
        cocktails.map((e) => <Cocktail id={e.idDrink} key={e.idDrink}></Cocktail>) : <h3>Error: Search not Found</h3>}
    </div>
  );
}

export default Home;