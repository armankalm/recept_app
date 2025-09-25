// app/layout.tsx
import "./globals.css";
import { RecipesProvider } from "./RecipesProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru">
        <body className="antialiased bg-white text-gray-900">
        <RecipesProvider>{children}</RecipesProvider>
        </body>
        </html>
    );
}
