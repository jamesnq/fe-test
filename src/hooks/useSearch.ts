import { useState, useCallback } from "react";
import { searchService } from "@/services/searchService";
import type { SearchResult } from "@/types/search";

export function useSearch() {
    const [results, setResults] = useState<SearchResult[]>([]);
    const [total, setTotal] = useState<number | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const performSearch = useCallback(async (term: string) => {
        if (!term.trim()) return;

        setIsSearching(true);
        setError(null);

        try {
            const data = await searchService.fetchSearchResults();
            setResults(data.ResultItems ?? []);
            setTotal(data.TotalNumberOfResults ?? null);
        } catch (e) {
            const errorMessage =
                e instanceof Error ? e.message : "Something went wrong";
            setError(errorMessage);
            setResults([]);
            setTotal(null);
            throw e; // Re-throw for notification handling
        } finally {
            setIsSearching(false);
        }
    }, []);

    const clearSearch = useCallback(() => {
        setResults([]);
        setTotal(null);
        setError(null);
    }, []);

    return {
        results,
        total,
        isSearching,
        error,
        performSearch,
        clearSearch,
    };
}
