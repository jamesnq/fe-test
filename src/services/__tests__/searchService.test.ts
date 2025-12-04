import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { searchService, SearchError } from "../searchService";

describe("searchService", () => {
    const originalFetch = globalThis.fetch;

    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        globalThis.fetch = originalFetch;
    });

    describe("fetchSearchResults", () => {
        it("should fetch and return search results successfully", async () => {
            const mockData = {
                TotalNumberOfResults: 10,
                Page: 1,
                PageSize: 10,
                ResultItems: [
                    {
                        DocumentId: "1",
                        DocumentTitle: { Text: "Test" },
                        DocumentExcerpt: { Text: "Test excerpt" },
                        DocumentURI: "https://test.com",
                    },
                ],
            };

            globalThis.fetch = vi.fn(async () => ({
                ok: true,
                json: async () => mockData,
            })) as any;

            const result = await searchService.fetchSearchResults();
            expect(result).toEqual(mockData);
        });

        it("should throw SearchError when response is not ok", async () => {
            globalThis.fetch = vi.fn(async () => ({
                ok: false,
                statusText: "Not Found",
                status: 404,
            })) as any;

            await expect(searchService.fetchSearchResults()).rejects.toThrow(
                SearchError
            );
        });

        it("should throw SearchError on network error", async () => {
            globalThis.fetch = vi.fn(() => Promise.reject(new Error("Network error"))) as any;

            await expect(searchService.fetchSearchResults()).rejects.toThrow(
                SearchError
            );
        });
    });

    describe("fetchSuggestions", () => {
        it("should fetch and return suggestions successfully", async () => {
            const mockData = {
                suggestions: ["test1", "test2", "test3"],
            };

            globalThis.fetch = vi.fn(async () => ({
                ok: true,
                json: async () => mockData,
            })) as any;

            const result = await searchService.fetchSuggestions();
            expect(result).toEqual(mockData.suggestions);
        });

        it("should return empty array when response is not ok", async () => {
            globalThis.fetch = vi.fn(async () => ({
                ok: false,
            })) as any;

            const result = await searchService.fetchSuggestions();
            expect(result).toEqual([]);
        });

        it("should return empty array when suggestions is not an array", async () => {
            globalThis.fetch = vi.fn(async () => ({
                ok: true,
                json: async () => ({ suggestions: null }),
            })) as any;

            const result = await searchService.fetchSuggestions();
            expect(result).toEqual([]);
        });

        it("should return empty array on network error", async () => {
            globalThis.fetch = vi.fn(() => Promise.reject(new Error("Network error"))) as any;

            const result = await searchService.fetchSuggestions();
            expect(result).toEqual([]);
        });
    });
});
