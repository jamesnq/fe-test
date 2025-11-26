export type HighlightPart = {
    type: "text" | "highlight";
    value: string;
};

export function highlightText(text: string, terms: string[]): HighlightPart[] {
    const normalizedTerms = terms
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => t.toLowerCase());

    if (!text || normalizedTerms.length === 0) {
        return [{ type: "text", value: text }];
    }

    const pattern = normalizedTerms
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|");

    if (!pattern) return [{ type: "text", value: text }];

    const regex = new RegExp(`(${pattern})`, "gi");
    const parts: HighlightPart[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push({ type: "text", value: text.slice(lastIndex, match.index) });
        }

        parts.push({ type: "highlight", value: match[0] });
        lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
        parts.push({ type: "text", value: text.slice(lastIndex) });
    }

    return parts;
}
