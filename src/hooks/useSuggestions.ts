import { useState, useEffect, useCallback, useMemo } from "react";
import { searchService } from "@/services/searchService";
import { SEARCH_CONFIG } from "@/constants/api";

export function useSuggestions(query: string) {
    const [allSuggestions, setAllSuggestions] = useState<string[]>([]);
    const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);

    useEffect(() => {
        async function loadSuggestions() {
            const suggestions = await searchService.fetchSuggestions();
            setAllSuggestions(suggestions);
        }

        loadSuggestions();
    }, []);

    const visibleSuggestions = useMemo(() => {
        if (query.length <= SEARCH_CONFIG.MIN_QUERY_LENGTH || allSuggestions.length === 0) {
            return [];
        }

        const terms = query
            .split(/\s+/)
            .map((t) => t.trim())
            .filter(Boolean)
            .map((t) => t.toLowerCase());

        return allSuggestions
            .filter((s) => {
                const ls = s.toLowerCase();
                return terms.every((t) => ls.includes(t));
            })
            .slice(0, SEARCH_CONFIG.MAX_SUGGESTIONS);
    }, [query, allSuggestions]);

    const isSuggestionOpen = visibleSuggestions.length > 0;

    const resetSuggestionIndex = useCallback(() => {
        setActiveSuggestionIndex(-1);
    }, []);

    const navigateSuggestions = useCallback(
        (direction: "up" | "down") => {
            if (direction === "down") {
                setActiveSuggestionIndex((prev) => {
                    const next = prev + 1;
                    return next >= visibleSuggestions.length ? 0 : next;
                });
            } else {
                setActiveSuggestionIndex((prev) => {
                    const next = prev - 1;
                    return next < 0 ? visibleSuggestions.length - 1 : next;
                });
            }
        },
        [visibleSuggestions.length]
    );

    return {
        visibleSuggestions,
        isSuggestionOpen,
        activeSuggestionIndex,
        resetSuggestionIndex,
        navigateSuggestions,
    };
}
