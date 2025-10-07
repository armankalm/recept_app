"use client";
import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useRecipes } from "../../RecipesProvider";

export default function RecipeDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { recipes, loading } = useRecipes();

    const recipe = recipes.find((r) => String(r.id) === id);

    // Состояние для отслеживания выполненных шагов
    const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

    // Загружаем состояние из localStorage при монтировании
    useEffect(() => {
        if (recipe) {
            const storageKey = `recipe_${recipe.id}_steps`;
            const saved = localStorage.getItem(storageKey);
            if (saved) {
                setCompletedSteps(new Set(JSON.parse(saved)));
            } else {
                setCompletedSteps(new Set());
            }
        }
    }, [recipe]);

    // Сохраняем состояние в localStorage при изменении
    useEffect(() => {
        if (recipe && completedSteps.size >= 0) {
            const storageKey = `recipe_${recipe.id}_steps`;
            localStorage.setItem(storageKey, JSON.stringify(Array.from(completedSteps)));
        }
    }, [completedSteps, recipe]);

    // Переключение статуса шага
    const toggleStep = (stepIndex: number) => {
        setCompletedSteps((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(stepIndex)) {
                newSet.delete(stepIndex);
            } else {
                newSet.add(stepIndex);
            }
            return newSet;
        });
    };

    // Сброс всех шагов
    const resetSteps = () => {
        setCompletedSteps(new Set());
    };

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




                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                            Шаги приготовления
                        </h2>
                        <button
                            onClick={resetSteps}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                        >
                            Сбросить
                        </button>
                    </div>

                    <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                        Выполнено: {completedSteps.size} из {recipe.steps.length}
                    </div>

                    <div className="space-y-4">
                        {recipe.steps
                            .sort((a, b) => a.step_number - b.step_number)
                            .map((s, index) => {
                                const isCompleted = completedSteps.has(index);
                                return (
                                    <div
                                        key={`step-${index}`}
                                        className={`p-4 rounded-xl shadow-md cursor-pointer transition ${
                                            isCompleted
                                                ? "bg-green-100 dark:bg-green-900 border-2 border-green-500"
                                                : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                                        }`}
                                        onClick={() => toggleStep(index)}
                                    >
                                        <div className="flex items-start gap-3">
                                            <input
                                                type="checkbox"
                                                checked={isCompleted}
                                                readOnly
                                                className="mt-1 w-5 h-5 cursor-pointer pointer-events-none"
                                            />
                                            <div className="flex-1">
                                                <h3
                                                    className={`text-lg font-bold mb-2 ${
                                                        isCompleted
                                                            ? "text-green-700 dark:text-green-300 line-through"
                                                            : "text-blue-600 dark:text-blue-400"
                                                    }`}
                                                >
                                                    Шаг {index + 1}/{recipe.steps.length}
                                                </h3>
                                                <p
                                                    className={`${
                                                        isCompleted
                                                            ? "text-gray-600 dark:text-gray-400 line-through"
                                                            : "text-gray-800 dark:text-gray-200"
                                                    }`}
                                                >
                                                    {s.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>

                </>
            )}


        </main>
    );
}
