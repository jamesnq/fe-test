import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll } from "vitest";
import { vi } from "vitest";

// Setup DOM environment
beforeAll(() => {
    // Ensure fetch is available globally
    if (!globalThis.fetch) {
        globalThis.fetch = vi.fn() as any;
    }
});

// Cleanup after each test
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});
