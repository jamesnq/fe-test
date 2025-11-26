"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { highlightText } from "@/lib/highlight";

type SearchResult = {
  DocumentId: string;
  DocumentTitle: {
    Text: string;
  };
  DocumentExcerpt: {
    Text: string;
  };
  DocumentURI: string;
};

type SearchApiResponse = {
  TotalNumberOfResults: number;
  Page: number;
  PageSize: number;
  ResultItems: SearchResult[];
};

const SEARCH_ENDPOINT =
  "https://gist.githubusercontent.com/yuhong90/b5544baebde4bfe9fe2d12e8e5502cbf/raw/44deafab00fc808ed7fa0e59a8bc959d255b9785/queryResult.json";

const SUGGESTION_ENDPOINT =
  "https://gist.githubusercontent.com/yuhong90/b5544baebde4bfe9fe2d12e8e5502cbf/raw/e026dab444155edf2f52122aefbb80347c68de86/suggestion.json";

export default function Home() {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResult[]>([]);
  const [total, setTotal] = React.useState<number | null>(null);
  const [isSearching, setIsSearching] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [allSuggestions, setAllSuggestions] = React.useState<string[]>([]);
  const [visibleSuggestions, setVisibleSuggestions] = React.useState<string[]>(
    []
  );
  const [isSuggestionOpen, setIsSuggestionOpen] = React.useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = React.useState(-1);

  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    async function loadSuggestions() {
      try {
        const res = await fetch(SUGGESTION_ENDPOINT);
        if (!res.ok) return;
        const json: { suggestions?: string[] } = await res.json();
        if (Array.isArray(json.suggestions)) {
          setAllSuggestions(json.suggestions);
        }
      } catch {
        // ignore suggestion errors; typeahead is an enhancement
      }
    }

    loadSuggestions();
  }, []);

  async function performSearch(term: string) {
    if (!term.trim()) return;

    setIsSearching(true);
    setError(null);

    try {
      const res = await fetch(SEARCH_ENDPOINT);
      if (!res.ok) {
        throw new Error("Unable to fetch results");
      }

      const json = (await res.json()) as SearchApiResponse;
      setResults(json.ResultItems ?? []);
      setTotal(json.TotalNumberOfResults ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setResults([]);
      setTotal(null);
    } finally {
      setIsSearching(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSuggestionOpen(false);
    setActiveSuggestionIndex(-1);
    performSearch(query);
  }

  function handleChange(value: string) {
    setQuery(value);

    if (value.length > 2 && allSuggestions.length > 0) {
      const terms = value
        .split(/\s+/)
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => t.toLowerCase());

      const matches = allSuggestions
        .filter((s) => {
          const ls = s.toLowerCase();
          return terms.every((t) => ls.includes(t));
        })
        .slice(0, 6);

      setVisibleSuggestions(matches);
      setIsSuggestionOpen(matches.length > 0);
      setActiveSuggestionIndex(-1);
    } else {
      setVisibleSuggestions([]);
      setIsSuggestionOpen(false);
      setActiveSuggestionIndex(-1);
    }
  }

  function applySuggestion(index: number) {
    const suggestion = visibleSuggestions[index];
    if (!suggestion) return;

    setQuery(suggestion);
    setIsSuggestionOpen(false);
    setActiveSuggestionIndex(-1);
    performSearch(suggestion);

    if (inputRef.current) {
      inputRef.current.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!isSuggestionOpen || visibleSuggestions.length === 0) {
      if (e.key === "Enter") {
        handleSubmit(e as unknown as React.FormEvent);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) => {
        const next = prev + 1;
        return next >= visibleSuggestions.length ? 0 : next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) => {
        const next = prev - 1;
        return next < 0 ? visibleSuggestions.length - 1 : next;
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeSuggestionIndex >= 0) {
        applySuggestion(activeSuggestionIndex);
      } else {
        handleSubmit(e as unknown as React.FormEvent);
      }
    } else if (e.key === "Escape") {
      setIsSuggestionOpen(false);
      setActiveSuggestionIndex(-1);
    }
  }

  function handleClear() {
    setQuery("");
    setVisibleSuggestions([]);
    setIsSuggestionOpen(false);
    setActiveSuggestionIndex(-1);
    setResults([]);
    setTotal(null);

    if (inputRef.current) {
      inputRef.current.focus();
    }
  }

  const queryTerms = React.useMemo(
    () =>
      query
        .split(/\s+/)
        .map((t) => t.trim())
        .filter(Boolean),
    [query]
  );

  return (
    <div className="min-h-screen bg-zinc-100">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-4">
          <span className="text-sm font-semibold tracking-wide text-zinc-700">
            GovTech DCube Search
          </span>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col px-4 py-10">
        <form
          onSubmit={handleSubmit}
          className="relative mx-auto flex w-full max-w-3xl items-center gap-2"
        >
          <div className="relative flex-1">
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search for services, schemes, information..."
              className="pr-9"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute inset-y-0 right-2 flex items-center text-zinc-400 hover:text-zinc-600"
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            {isSuggestionOpen && visibleSuggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-sm border border-zinc-200 bg-white py-1 text-sm shadow-lg">
                {visibleSuggestions.map((s, index) => (
                  <li
                    key={s}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      applySuggestion(index);
                    }}
                    className={`cursor-pointer px-3 py-2 hover:bg-zinc-100 ${
                      index === activeSuggestionIndex
                        ? "bg-zinc-100 text-zinc-900"
                        : "text-zinc-800"
                    }`}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button type="submit" className="h-11 px-5">
            Search
          </Button>
        </form>

        <section className="mx-auto mt-10 w-full max-w-3xl">
          {isSearching && (
            <p className="text-sm text-zinc-500">Searching…</p>
          )}
          {error && !isSearching && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {!isSearching && !error && total !== null && (
            <p className="mb-4 text-sm text-zinc-500">
              Showing {results.length} of {total} results
            </p>
          )}

          <ul className="space-y-5">
            {results.map((item) => {
              const titleParts = highlightText(item.DocumentTitle.Text, queryTerms);
              const excerptParts = highlightText(
                item.DocumentExcerpt.Text,
                queryTerms
              );

              return (
                <li key={item.DocumentId} className="border-b border-zinc-200 pb-4">
                  <a
                    href={item.DocumentURI}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-blue-700 hover:underline"
                  >
                    {titleParts.map((part, idx) => (
                      <span
                        key={idx}
                        className={
                          part.type === "highlight" ? "bg-yellow-200" : undefined
                        }
                      >
                        {part.value}
                      </span>
                    ))}
                  </a>
                  <p className="mt-1 text-xs text-zinc-500">
                    {excerptParts.map((part, idx) => (
                      <span
                        key={idx}
                        className={
                          part.type === "highlight" ? "bg-yellow-200" : undefined
                        }
                      >
                        {part.value}
                      </span>
                    ))}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-400 truncate">
                    {item.DocumentURI}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
