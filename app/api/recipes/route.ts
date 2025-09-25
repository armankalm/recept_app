import { NextResponse } from "next/server";

export async function GET() {
    const url = process.env.SHEET_URL;

    if (!url) {
        return NextResponse.json(
            { error: "SHEET_URL не указан в .env.local" },
            { status: 500 }
        );
    }

    try {
        const res = await fetch(url);
        const data = await res.json();
        return NextResponse.json(data);
    } catch (e) {
        return NextResponse.json(
            { error: "Ошибка при запросе к Google Apps Script" },
            { status: 500 }
        );
    }
}
