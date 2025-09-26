"use client";
import { use } from "react";
import Link from "next/link";
import { useRecipes } from "../../RecipesProvider";

export default function RecipeDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { recipes, loading } = useRecipes();


    const recipe = recipes.find((r) => String(r.id) === id);

    if (!recipe) return <p className="p-6 text-red-600">Рецепт не найден</p>;

    return (
        <main className="p-6 max-w-3xl mx-auto">
            {loading ? (
                <p className="text-center text-gray-700">Загрузка...</p>
            ) : (
                <>

                    <Link
                        href="/"
                        className="inline-block mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 transition"
                    >
                        ← Назад к рецептам
                    </Link>

                    <h1 className="text-3xl font-bold mb-4 text-white">{recipe.title}</h1>

                    {recipe.image && (
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-64 object-cover rounded-xl mb-6"
                        />
                    )}

                    <p className="text-white mb-6">{recipe.description}</p>

                    <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                        Ингредиенты
                    </h2>
                    <div className="p-4 rounded-xl bg-gray-100 dark:bg-gray-800 shadow-md mb-6">
                        <ul className="list-disc list-inside space-y-2 text-gray-900 dark:text-gray-100">
                            {recipe.ingredients.map((i, index) => (
                                <li key={`${i.id}-${index}`} className="flex gap-2">
                                    <span className="font-medium">{i.name}</span>
                                    <span className="text-gray-600 dark:text-gray-300">— {i.amount}</span>
                                </li>
                            ))}
                        </ul>
                    </div>




                    <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                        Шаги приготовления
                    </h2>
                    <div className="space-y-6">
                        {recipe.steps
                            .sort((a, b) => a.step_number - b.step_number)
                            .map((s, index) => (
                                <div
                                    key={`${s.id}-${index}`}
                                    className="p-4 rounded-xl bg-gray-100 dark:bg-gray-800 shadow-md"
                                >
                                    <h3 className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-2">
                                        Шаг {index + 1}/{recipe.steps.length}
                                    </h3>
                                    <p className="text-gray-800 dark:text-gray-200">
                                        {s.description}
                                    </p>
                                </div>
                            ))}
                    </div>

                </>
            )}


        </main>
    );
}
