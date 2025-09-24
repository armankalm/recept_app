"use client";
import { createContext, useContext, useState, useEffect } from "react";

type Recipe = {
    id: string;
    title: string;
    description: string;
    image?: string;
    ingredients: { id: string; name: string; amount: string }[];
    steps: { id: string; step_number: number; description: string }[];
};

type RecipesContextType = {
    recipes: Recipe[];
    loading: boolean;
};

const RecipesContext = createContext<RecipesContextType>({
    recipes: [],
    loading: true,
});

export function RecipesProvider({ children }: { children: React.ReactNode }) {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/recipes")
            .then((res) => res.json())
            .then((data) => {
                setRecipes(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Ошибка загрузки:", err);
                setLoading(false);
            });
    }, []);

    return (
        <RecipesContext.Provider value={{ recipes, loading }}>
            {children}
        </RecipesContext.Provider>
    );
}

export function useRecipes() {
    return useContext(RecipesContext);
}
