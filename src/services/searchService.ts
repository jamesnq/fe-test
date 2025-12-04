import { API_ENDPOINTS } from "@/constants/api";
import type {
    SearchApiResponse,
    SuggestionApiResponse,
} from "@/types/search";

export class SearchError extends Error {
    constructor(message: string, public statusCode?: number) {
        super(message);
        this.name = "SearchError";
    }
}

export const searchService = {
    async fetchSearchResults(): Promise<SearchApiResponse> {
        try {
            const response = await fetch(API_ENDPOINTS.SEARCH);

            if (!response.ok) {
                throw new SearchError(
                    `Failed to fetch search results: ${response.statusText}`,
                    response.status
                );
            }

            const data = await response.json();
            return data as SearchApiResponse;
        } catch (error) {
            if (error instanceof SearchError) {
                throw error;
            }
            throw new SearchError(
                error instanceof Error ? error.message : "Unknown error occurred"
            );
        }
    },

    async fetchSuggestions(): Promise<string[]> {
        try {
            const response = await fetch(API_ENDPOINTS.SUGGESTION);

            if (!response.ok) {
                // Suggestions are optional, don't throw error
                return [];
            }

            const data: SuggestionApiResponse = await response.json();
            return Array.isArray(data.suggestions) ? data.suggestions : [];
        } catch {
            // Suggestions are enhancement, fail silently
            return [];
        }
    },
};
