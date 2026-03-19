'use client';
import { getCocktailById } from "@/lib/api/cocktail";
import { CocktailT } from "@/types";
import { AxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const chainIngredients = (cocktail: CocktailT) => {
    const strIngredientsVector = [cocktail.strIngredient1, cocktail.strIngredient2, cocktail.strIngredient3, cocktail.strIngredient4, cocktail.strIngredient5, cocktail.strIngredient6, cocktail.strIngredient7, cocktail.strIngredient8, cocktail.strIngredient9, cocktail.strIngredient10, cocktail.strIngredient11, cocktail.strIngredient12, cocktail.strIngredient13, cocktail.strIngredient14, cocktail.strIngredient15]
    var strIngredients = ""
    for(const ingredient of strIngredientsVector) {
        if(ingredient) {
            strIngredients = strIngredients + ingredient + ", "
        } else {
            return strIngredients.slice(0, -2)
        }
    }
}

const SpecificCocktail = () => {

    const { id } = useParams();

    const [cocktail, setCocktail] = useState<CocktailT|null>(null);
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(()=>{
        getCocktailById(Number(id)).then((res)=>{
            setCocktail(res);
        }).catch((e:AxiosError)=>{
            setError(e.message)
        }).finally(()=>{
            setLoading(false);
        })
    },[id]);

    return(
        <div>
            <h1>Specific Cocktail</h1>
            {!cocktail && loading && <h1>Loading...</h1>}
            {cocktail &&
            (<>
                <img src={cocktail.strDrinkThumb} width="250" height="250"/>
                <p><b>Name: </b>{cocktail.strDrink}</p>
                <p><b>Category: </b>{cocktail.strCategory}</p>
                <p><b>Alcoholic: </b>{cocktail.strAlcoholic}</p>
                <p><b>Glass: </b>{cocktail.strGlass}</p>
                <p><b>Instructions: </b>{cocktail.strInstructions}</p>
                <p><b>Ingredients: </b>{chainIngredients(cocktail)}</p>
            </>)}
            {error && <h2>{error}</h2>}
        </div>
    )

};

export default SpecificCocktail;