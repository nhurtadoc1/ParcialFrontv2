import { useEffect, useState } from "react";
import type { CocktailT } from "../../types";
import { getCocktailById } from "@/lib/api/cocktail";
import { AxiosError } from "axios";
import Link from "next/link"


export const Cocktail = (params: {id: number}) => {

    const [cocktail, setCocktail] = useState<CocktailT|null>(null);
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);

    const URL = "/" + params.id

    useEffect(()=>{
        getCocktailById(params.id).then((res)=>{
            setCocktail(res);
        }).catch((e:AxiosError)=>{
            setError(e.message)
        }).finally(()=>{
            setLoading(false);
        })
    },[params.id]);

    return(
        <>
            {loading && <h2>Loading...</h2>}
            {error && <h3>Error: {error}</h3>}
            {cocktail ? <div className="mainContainer">
                <Link href={URL}>
                    <img
                        src={cocktail.strDrinkThumb}
                        width="250"
                        height="250"
                    />
                </Link>
                <div className="characterDataContainer">
                    <h2>{cocktail.strDrink}</h2>
                </div>
            </div> : <h1>Loading...</h1>}
        </>
    )
}