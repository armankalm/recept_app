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

                    <h2 className="text-2xl font-semibold mb-2 text-white">Ингредиенты</h2>
                    <ul className="list-disc list-inside mb-6 text-white">
                        {recipe.ingredients.map((i, index) => (
                            <li key={`${i.id}-${index}`}>
                                {i.name} — {i.amount}
                            </li>
                        ))}
                    </ul>

                    <ol className="list-decimal list-inside text-white space-y-2">
                        {recipe.steps
                            .sort((a, b) => a.step_number - b.step_number)
                            .map((s, index) => (
                                <li key={`${s.id}-${index}`}>{s.description}</li>
                            ))}
                    </ol>
                </>
            )}


        </main>
    );
}
