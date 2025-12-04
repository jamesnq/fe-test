"use client";

import type { SearchResult } from "@/types/search";
import { highlightText } from "@/lib/highlight";

type SearchResultsProps = {
  results: SearchResult[];
  total: number | null;
  isSearching: boolean;
  error: string | null;
  queryTerms: string[];
};

export function SearchResults({
  results,
  total,
  isSearching,
  error,
  queryTerms,
}: SearchResultsProps) {
  return (
    <section className="mx-auto mt-10 w-full max-w-3xl">
      {isSearching && <p className="text-sm text-zinc-500">Searching…</p>}
      
      {error && !isSearching && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {!isSearching && !error && total !== null && (
        <p className="mb-4 text-sm text-zinc-500">
          Showing {results.length} of {total} results
        </p>
      )}

      <ul className="space-y-5">
        {results.map((item) => (
          <SearchResultItem
            key={item.DocumentId}
            item={item}
            queryTerms={queryTerms}
          />
        ))}
      </ul>
    </section>
  );
}

type SearchResultItemProps = {
  item: SearchResult;
  queryTerms: string[];
};

function SearchResultItem({ item, queryTerms }: SearchResultItemProps) {
  const titleParts = highlightText(item.DocumentTitle.Text, queryTerms);
  const excerptParts = highlightText(item.DocumentExcerpt.Text, queryTerms);

  return (
    <li className="border-b border-zinc-200 pb-4">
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
}
