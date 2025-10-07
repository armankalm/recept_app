"use client";
import React, { Component, ReactNode } from "react";
import { logger } from "@/lib/logger";

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        logger.error("React Error Boundary поймал ошибку", error, {
            componentStack: errorInfo.componentStack,
        });
    }

    render() {
        if (this.state.hasError) {
            return (
                this.props.fallback || (
                    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                        <div className="text-center p-8">
                            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
                                Что-то пошло не так
                            </h1>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">
                                Произошла ошибка при отображении страницы.
                            </p>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                                Перезагрузить страницу
                            </button>
                        </div>
                    </div>
                )
            );
        }

        return this.props.children;
    }
}
