"use client";
import { useState } from "react";
import Link from "next/link";
import { useRecipes } from "./RecipesProvider";

export default function Page() {
    const { recipes, loading, error } = useRecipes();
    const [search, setSearch] = useState("");
    const [ingredientFilter, setIngredientFilter] = useState("");
    const [typeFilter, setTypeFilter] = useState("");

    console.log(recipes);

    const filtered = recipes.filter((r) => {
        const titleMatch = r.title?.toLowerCase().includes(search.toLowerCase());
        const ingredientMatch = ingredientFilter
            ? r.ingredients.some((i) =>
                i.name.toLowerCase().includes(ingredientFilter.toLowerCase())
            )
            : true;
        const typeMatch = typeFilter ? r.type?.toLowerCase() === typeFilter.toLowerCase() : true;
        return titleMatch && ingredientMatch && typeMatch;
    });

    const allIngredients = Array.from(
        new Set(recipes.flatMap((r) => r.ingredients.map((i) => i.name.toLowerCase())))
    );

    const allTypes = Array.from(
        new Set(recipes.map((r) => r.type).filter(Boolean))
    );

    return (
        <main className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                Рецепты
            </h1>

            {error && (
                <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded">
                    <p className="text-red-700 dark:text-red-200">
                        Ошибка: {error}
                    </p>
                </div>
            )}

            {loading ? (
                <p className="text-center text-gray-900 dark:text-white">Загрузка...</p>
            ) : (
                <>
                    {/* Панель фильтров */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <input
                            type="text"
                            placeholder="Поиск по названию..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border p-2 rounded-lg flex-1 text-gray-900 dark:text-white bg-white dark:bg-gray-800"
                        />
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="border p-2 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800"
                        >
                            <option value="">Все категории</option>
                            {allTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                        <select
                            value={ingredientFilter}
                            onChange={(e) => setIngredientFilter(e.target.value)}
                            className="border p-2 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-800"
                        >
                            <option value="">Все ингредиенты</option>
                            {allIngredients.map((ing) => (
                                <option key={ing} value={ing}>
                                    {ing}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Карточки рецептов */}
                    {filtered.length === 0 ? (
                        <p className="text-gray-900 dark:text-white">Ничего не найдено</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {filtered.map((r) => (
                                <Link
                                    key={r.id}
                                    href={`/recipes/${r.id}`}
                                    className="rounded-2xl shadow hover:shadow-lg transition overflow-hidden bg-white dark:bg-gray-900"
                                >
                                    {r.image && (
                                        <img
                                            src={r.image}
                                            alt={r.title}
                                            className="w-full h-48 object-cover"
                                        />
                                    )}
                                    <div className="p-4">
                                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {r.title}
                                        </h2>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </>
            )}
        </main>
    );
}
