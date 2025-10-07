type LogLevel = "info" | "warn" | "error";

interface LogContext {
    [key: string]: unknown;
}

class Logger {
    private formatTimestamp(): string {
        return new Date().toISOString();
    }

    private formatMessage(level: LogLevel, message: string, context?: LogContext): string {
        const timestamp = this.formatTimestamp();
        const contextStr = context ? ` | ${JSON.stringify(context)}` : "";
        return `[${timestamp}] [${level.toUpperCase()}] ${message}${contextStr}`;
    }

    info(message: string, context?: LogContext): void {
        const formatted = this.formatMessage("info", message, context);
        console.log(formatted);
    }

    warn(message: string, context?: LogContext): void {
        const formatted = this.formatMessage("warn", message, context);
        console.warn(formatted);
    }

    error(message: string, error?: Error | unknown, context?: LogContext): void {
        const errorContext = error instanceof Error
            ? {
                errorMessage: error.message,
                stack: error.stack,
                ...context
              }
            : { error, ...context };

        const formatted = this.formatMessage("error", message, errorContext);
        console.error(formatted);

        // В production можно отправлять в Sentry или другой сервис
        if (typeof window === "undefined" && process.env.NODE_ENV === "production") {
            // Здесь можно добавить запись в файл или отправку в внешний сервис
        }
    }
}

export const logger = new Logger();
