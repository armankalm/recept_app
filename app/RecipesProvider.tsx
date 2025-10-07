"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { logger } from "@/lib/logger";

type Recipe = {
    id: string;
    title: string;
    description: string;
    type?: string;
    image?: string;
    ingredients: { id: string; name: string; amount: string }[];
    steps: { id: string; step_number: number; description: string }[];
};

type RecipesContextType = {
    recipes: Recipe[];
    loading: boolean;
    error: string | null;
};

const RecipesContext = createContext<RecipesContextType>({
    recipes: [],
    loading: true,
    error: null,
});

const CACHE_KEY = "recipes_cache";
const CACHE_TIMESTAMP_KEY = "recipes_cache_timestamp";
const CACHE_DURATION = 5 * 60 * 1000; // 5 минут в миллисекундах

export function RecipesProvider({ children }: { children: React.ReactNode }) {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadRecipes = () => {
        logger.info("Начало загрузки рецептов");

        fetch("/api/recipes")
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP ошибка: ${res.status}`);
                }
                return res.json();
            })
            .then((data) => {
                if (data.error) {
                    throw new Error(data.error);
                }
                logger.info("Рецепты успешно загружены", { count: data.length });

                // Сохраняем в кэш
                localStorage.setItem(CACHE_KEY, JSON.stringify(data));
                localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());

                setRecipes(data);
                setLoading(false);
            })
            .catch((err) => {
                const errorMessage = err instanceof Error ? err.message : "Неизвестная ошибка";
                logger.error("Ошибка загрузки рецептов", err);
                setError(errorMessage);
                setLoading(false);
            });
    };

    useEffect(() => {
        // Проверяем кэш
        const cachedData = localStorage.getItem(CACHE_KEY);
        const cachedTimestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);

        if (cachedData && cachedTimestamp) {
            const age = Date.now() - parseInt(cachedTimestamp, 10);

            if (age < CACHE_DURATION) {
                // Кэш свежий, используем его
                logger.info("Загрузка рецептов из кэша");
                setRecipes(JSON.parse(cachedData));
                setLoading(false);
                return;
            } else {
                logger.info("Кэш устарел, загружаем свежие данные");
            }
        }

        // Кэш отсутствует или устарел, загружаем данные
        loadRecipes();

        // Устанавливаем интервал для обновления каждые 5 минут
        const intervalId = setInterval(() => {
            logger.info("Автоматическое обновление рецептов");
            loadRecipes();
        }, CACHE_DURATION);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <RecipesContext.Provider value={{ recipes, loading, error }}>
            {children}
        </RecipesContext.Provider>
    );
}

export function useRecipes() {
    return useContext(RecipesContext);
}
