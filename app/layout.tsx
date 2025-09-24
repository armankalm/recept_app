import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google"; // ✅ берем реальные Google Fonts
import "./globals.css";
import { RecipesProvider } from "./RecipesProvider";


const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
    variable: "--font-roboto-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Recept App",
    description: "Рецепты из Google Sheets",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className={`${inter.variable} ${robotoMono.variable} antialiased`}>
        <RecipesProvider>{children}</RecipesProvider>
        </body>
        </html>
    );
}
