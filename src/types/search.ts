export type SearchResult = {
    DocumentId: string;
    DocumentTitle: {
        Text: string;
    };
    DocumentExcerpt: {
        Text: string;
    };
    DocumentURI: string;
};

export type SearchApiResponse = {
    TotalNumberOfResults: number;
    Page: number;
    PageSize: number;
    ResultItems: SearchResult[];
};

export type SuggestionApiResponse = {
    suggestions?: string[];
};

export type HighlightPart = {
    type: "text" | "highlight";
    value: string;
};
