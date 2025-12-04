# GovTech DCube Search

A modern, performant search application for GovTech services, schemes, and information, built with Next.js 16 and React 19.

## 🚀 Features

- **Advanced Search**: Fast and accurate search with real-time results
- **Smart Autocomplete**: Intelligent suggestion system with keyboard navigation
- **Highlighted Results**: Search terms highlighted in results for better visibility
- **Error Handling**: User-friendly toast notifications for errors
- **Responsive Design**: Modern UI built with TailwindCSS and shadcn/ui
- **TypeScript**: Full type safety throughout the application
- **Comprehensive Testing**: Unit tests for all core functionality
- **Modular Architecture**: Clean, maintainable code structure

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Main search page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── ui/               # Base UI components (shadcn/ui)
│   │   ├── button.tsx
│   │   └── input.tsx
│   ├── SearchForm.tsx    # Search input with autocomplete
│   ├── SearchResults.tsx # Search results display
│   ├── SuggestionList.tsx # Autocomplete suggestions
│   └── Toast.tsx         # Toast notification system
├── hooks/                # Custom React hooks
│   ├── useSearch.ts      # Search logic hook
│   ├── useSuggestions.ts # Autocomplete logic hook
│   └── useToast.ts       # Toast notifications hook
├── services/             # API service layer
│   └── searchService.ts  # Search & suggestions API
├── lib/                  # Utility functions
│   ├── utils.ts          # General utilities
│   └── highlight.ts      # Text highlighting utility
├── types/                # TypeScript type definitions
│   └── search.ts         # Search-related types
└── constants/            # Application constants
    └── api.ts            # API endpoints & config
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react)
- **Package Manager**: Bun

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd fe-test
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

## 🚀 Getting Started

### Development

Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

```bash
bun run build
bun run start
```

### Linting

```bash
bun run lint
```

## 🧪 Testing

The project includes comprehensive unit tests for all core functionality.

### Run Tests

```bash
bun run test
```

### Run Tests with UI

```bash
bun run test:ui
```

### Generate Coverage Report

```bash
bun run test:coverage
```

### Test Coverage

Tests are included for:

- ✅ Utility functions (text highlighting) - 8 tests
- ✅ API services (search & suggestions) - 7 tests
- 📝 Custom hooks - Examples provided (run with Node.js: `npx vitest`)
- 📝 Components - Examples provided (run with Node.js: `npx vitest`)

**Note**: Hook and component tests require Node.js + Vitest due to jsdom compatibility. Current tests focus on core business logic (15/15 passing with Bun).

## 🎯 Key Features Explained

### Modular Architecture

The application follows a clean, modular architecture:

- **Services Layer**: Encapsulates all API calls with error handling
- **Hooks Layer**: Reusable business logic in custom React hooks
- **Components Layer**: Presentational components with clear responsibilities
- **Types Layer**: Centralized TypeScript type definitions
- **Constants Layer**: Configuration and constant values

### Error Handling

The application implements robust error handling:

- Custom `SearchError` class for API errors
- Toast notification system for user feedback
- Graceful degradation (suggestions fail silently as they're optional)
- Clear error messages displayed to users

### Search Features

- **Real-time Search**: Instant results as you type
- **Autocomplete**: Smart suggestions based on query terms
- **Keyboard Navigation**: Arrow keys to navigate suggestions, Enter to select
- **Highlighted Results**: Search terms highlighted in both titles and excerpts
- **Clear Function**: Quick reset of search state

## 🔧 Configuration

### API Endpoints

API endpoints are configured in `src/constants/api.ts`:

```typescript
export const API_ENDPOINTS = {
  SEARCH: "...",
  SUGGESTION: "...",
};
```

### Search Settings

Search behavior can be customized in `src/constants/api.ts`:

```typescript
export const SEARCH_CONFIG = {
  MAX_SUGGESTIONS: 6,
  MIN_QUERY_LENGTH: 3,
};
```

## 🎨 UI Components

The project uses [shadcn/ui](https://ui.shadcn.com/) components:

- **Button**: Primary action button
- **Input**: Search input field

Custom components:

- **SearchForm**: Complete search interface with autocomplete
- **SearchResults**: Results display with highlighting
- **Toast**: Notification system for user feedback

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vitest Documentation](https://vitest.dev/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is for GovTech internal use.
