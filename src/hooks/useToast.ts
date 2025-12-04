import { useState, useCallback } from "react";

export type Toast = {
    id: string;
    message: string;
    type: "success" | "error" | "info";
};

export function useToast() {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback(
        (message: string, type: Toast["type"] = "info") => {
            const id = Math.random().toString(36).substr(2, 9);
            const toast: Toast = { id, message, type };

            setToasts((prev) => [...prev, toast]);

            // Auto dismiss after 5 seconds
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, 5000);

            return id;
        },
        []
    );

    const dismissToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return {
        toasts,
        showToast,
        dismissToast,
    };
}
