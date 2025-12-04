"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SuggestionList } from "./SuggestionList";

type SearchFormProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClear: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  visibleSuggestions: string[];
  isSuggestionOpen: boolean;
  activeSuggestionIndex: number;
  onSuggestionSelect: (index: number) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
};

export function SearchForm({
  query,
  onQueryChange,
  onSubmit,
  onClear,
  onKeyDown,
  visibleSuggestions,
  isSuggestionOpen,
  activeSuggestionIndex,
  onSuggestionSelect,
  inputRef,
}: SearchFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="relative mx-auto flex w-full max-w-3xl items-center gap-2"
    >
      <div className="relative flex-1">
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search for services, schemes, information..."
          className="pr-9"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-2 flex items-center text-zinc-400 hover:text-zinc-600"
            aria-label="Clear search"
          >
            ×
          </button>
        )}

        <SuggestionList
          suggestions={visibleSuggestions}
          isOpen={isSuggestionOpen}
          activeIndex={activeSuggestionIndex}
          onSelect={onSuggestionSelect}
        />
      </div>

      <Button type="submit" className="h-11 px-5">
        Search
      </Button>
    </form>
  );
}
