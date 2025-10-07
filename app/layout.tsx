// app/layout.tsx
import "./globals.css";
import { RecipesProvider } from "./RecipesProvider";
import { ErrorBoundary } from "./components/ErrorBoundary";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ru">
        <body className="antialiased bg-white text-gray-900">
        <ErrorBoundary>
            <RecipesProvider>{children}</RecipesProvider>
        </ErrorBoundary>
        </body>
        </html>
    );
}
