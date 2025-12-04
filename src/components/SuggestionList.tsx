"use client";

type SuggestionListProps = {
  suggestions: string[];
  isOpen: boolean;
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function SuggestionList({
  suggestions,
  isOpen,
  activeIndex,
  onSelect,
}: SuggestionListProps) {
  if (!isOpen || suggestions.length === 0) return null;

  return (
    <ul className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-sm border border-zinc-200 bg-white py-1 text-sm shadow-lg">
      {suggestions.map((suggestion, index) => (
        <li
          key={suggestion}
          onMouseDown={(e) => {
            e.preventDefault();
            onSelect(index);
          }}
          className={`cursor-pointer px-3 py-2 hover:bg-zinc-100 ${
            index === activeIndex
              ? "bg-zinc-100 text-zinc-900"
              : "text-zinc-800"
          }`}
        >
          {suggestion}
        </li>
      ))}
    </ul>
  );
}
