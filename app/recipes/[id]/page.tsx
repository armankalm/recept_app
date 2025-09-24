"use client";
import { use } from "react";
import Link from "next/link";
import { useRecipes } from "../../RecipesProvider";

export default function RecipeDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { recipes, loading } = useRecipes();

    if (loading) return <p className="p-6 text-white-700">Загрузка...</p>;

    const recipe = recipes.find((r) => String(r.id) === id);

    if (!recipe) return <p className="p-6 text-red-600">Рецепт не найден</p>;

    return (
        <main className="p-6 max-w-3xl mx-auto">
            <Link
                href="/"
                className="inline-block mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 transition"
            >
                ← Назад к рецептам
            </Link>

            <h1 className="text-3xl font-bold mb-4 text-white-900">{recipe.title}</h1>

            {recipe.image && (
                <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-64 object-cover rounded-xl mb-6"
                />
            )}

            <p className="text-white-800 mb-6">{recipe.description}</p>

            <h2 className="text-2xl font-semibold mb-2 text-white-900">Ингредиенты</h2>
            <ul className="list-disc list-inside mb-6 text-white-800">
                {recipe.ingredients.map((i) => (
                    <li key={i.id}>
                        {i.name} — {i.amount}
                    </li>
                ))}
            </ul>

            <h2 className="text-2xl font-semibold mb-2 text-white-900">Шаги</h2>
            <ol className="list-decimal list-inside text-white-800 space-y-2">
                {recipe.steps
                    .sort((a, b) => a.step_number - b.step_number)
                    .map((s) => (
                        <li key={s.id}>{s.description}</li>
                    ))}
            </ol>
        </main>
    );
}
