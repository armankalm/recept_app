import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";

export async function GET() {
    const url = process.env.SHEET_URL;

    if (!url) {
        logger.error("SHEET_URL не указан в переменных окружения");
        return NextResponse.json(
            { error: "SHEET_URL не указан в .env.local" },
            { status: 500 }
        );
    }

    try {
        logger.info("Запрос к Google Apps Script", { url });
        const res = await fetch(url);

        if (!res.ok) {
            logger.error("Ошибка HTTP ответа от Google Apps Script", undefined, {
                status: res.status,
                statusText: res.statusText,
                url,
            });
            return NextResponse.json(
                { error: `Ошибка HTTP: ${res.status}` },
                { status: res.status }
            );
        }

        const data = await res.json();
        logger.info("Успешно получены данные рецептов", { count: data?.length || 0 });
        logger.info("Успешно получены", { data });
        return NextResponse.json(data);
    } catch (e) {
        logger.error("Ошибка при запросе к Google Apps Script", e, { url });
        return NextResponse.json(
            { error: "Ошибка при запросе к Google Apps Script" },
            { status: 500 }
        );
    }
}
