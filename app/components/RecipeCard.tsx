"use client";
import Link from "next/link";

interface RecipeCardProps {
    id: number;
    title: string;
    image: string;
}

export default function RecipeCard({ id, title, image }: RecipeCardProps) {
    return (
        <Link href={`/recipes/${id}`}>
            <div className="rounded-2xl bg-white shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition duration-300">
                <div className="h-48 w-full overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover hover:opacity-90 transition"
                    />
                </div>
                <div className="p-4 text-center font-semibold text-lg text-black">{title}</div>
            </div>
        </Link>
    );
}
