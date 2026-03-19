import { CocktailVector } from "@/types";
import { api } from "./axios"

export const getCocktailById = async (id: number) => {
    const response = await api.get<CocktailVector>(`lookup.php?i=${id}`);
    return response.data.drinks[0];
};

export const getCocktailVectorBySearch = async (search: string) => {
    const response = await api.get<CocktailVector>(`search.php?s=${search}`);
    return response.data.drinks == null ? [] : response.data.drinks;
}

export const getRandomCocktailID = async (): Promise<string> => {
    const response = await api.get<CocktailVector>(`random.php`);
    return "/" + response.data.drinks[0].idDrink;
}