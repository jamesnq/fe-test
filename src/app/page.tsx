"use client";

import * as React from "react";
import { useSearch } from "@/hooks/useSearch";
import { useSuggestions } from "@/hooks/useSuggestions";
import { useToast } from "@/hooks/useToast";
import { SearchForm } from "@/components/SearchForm";
import { SearchResults } from "@/components/SearchResults";
import { ToastContainer } from "@/components/Toast";

export default function Home() {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const { results, total, isSearching, error, performSearch, clearSearch } =
    useSearch();
  
  const {
    visibleSuggestions,
    isSuggestionOpen,
    activeSuggestionIndex,
    resetSuggestionIndex,
    navigateSuggestions,
  } = useSuggestions(query);

  const { toasts, showToast, dismissToast } = useToast();

  async function handleSearch(term: string) {
    if (!term.trim()) return;

    try {
      await performSearch(term);
    } catch {
      showToast("Failed to fetch search results. Please try again.", "error");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    resetSuggestionIndex();
    handleSearch(query);
  }

  function applySuggestion(index: number) {
    const suggestion = visibleSuggestions[index];
    if (!suggestion) return;

    setQuery(suggestion);
    resetSuggestionIndex();
    handleSearch(suggestion);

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
      navigateSuggestions("down");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      navigateSuggestions("up");
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeSuggestionIndex >= 0) {
        applySuggestion(activeSuggestionIndex);
      } else {
        handleSubmit(e as unknown as React.FormEvent);
      }
    } else if (e.key === "Escape") {
      resetSuggestionIndex();
    }
  }

  function handleClear() {
    setQuery("");
    resetSuggestionIndex();
    clearSearch();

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
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-4">
          <span className="text-sm font-semibold tracking-wide text-zinc-700">
            GovTech DCube Search
          </span>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col px-4 py-10">
        <SearchForm
          query={query}
          onQueryChange={setQuery}
          onSubmit={handleSubmit}
          onClear={handleClear}
          onKeyDown={handleKeyDown}
          visibleSuggestions={visibleSuggestions}
          isSuggestionOpen={isSuggestionOpen}
          activeSuggestionIndex={activeSuggestionIndex}
          onSuggestionSelect={applySuggestion}
          inputRef={inputRef}
        />

        <SearchResults
          results={results}
          total={total}
          isSearching={isSearching}
          error={error}
          queryTerms={queryTerms}
        />
      </main>
    </div>
  );
}
