import { describe, it, expect } from "vitest";
import { highlightText } from "../highlight";

describe("highlightText", () => {
    it("should return text part when no terms provided", () => {
        const result = highlightText("Hello World", []);
        expect(result).toEqual([{ type: "text", value: "Hello World" }]);
    });

    it("should return text part when terms array is empty", () => {
        const result = highlightText("Hello World", []);
        expect(result).toEqual([{ type: "text", value: "Hello World" }]);
    });

    it("should highlight single matching term", () => {
        const result = highlightText("Hello World", ["Hello"]);
        expect(result).toEqual([
            { type: "highlight", value: "Hello" },
            { type: "text", value: " World" },
        ]);
    });

    it("should highlight multiple matching terms", () => {
        const result = highlightText("Hello World", ["Hello", "World"]);
        expect(result).toEqual([
            { type: "highlight", value: "Hello" },
            { type: "text", value: " " },
            { type: "highlight", value: "World" },
        ]);
    });

    it("should be case-insensitive", () => {
        const result = highlightText("Hello World", ["hello", "WORLD"]);
        expect(result).toEqual([
            { type: "highlight", value: "Hello" },
            { type: "text", value: " " },
            { type: "highlight", value: "World" },
        ]);
    });

    it("should handle partial matches", () => {
        const result = highlightText("Hello World", ["Wor"]);
        expect(result).toEqual([
            { type: "text", value: "Hello " },
            { type: "highlight", value: "Wor" },
            { type: "text", value: "ld" },
        ]);
    });

    it("should escape special regex characters", () => {
        const result = highlightText("Cost is $100", ["$100"]);
        expect(result).toEqual([
            { type: "text", value: "Cost is " },
            { type: "highlight", value: "$100" },
        ]);
    });

    it("should handle empty text", () => {
        const result = highlightText("", ["test"]);
        expect(result).toEqual([{ type: "text", value: "" }]);
    });
});
