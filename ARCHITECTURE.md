# Architecture Overview

## 📐 Module Structure

```
┌─────────────────────────────────────────────────┐
│                   APP LAYER                      │
│  (src/app/page.tsx)                             │
│  - Orchestrates UI flow                         │
│  - Manages local state                          │
└────────────┬────────────────────────────────────┘
             │
    ┌────────┴─────────┬──────────────┬───────────┐
    │                  │              │           │
    ▼                  ▼              ▼           ▼
┌──────────┐    ┌──────────┐   ┌──────────┐  ┌──────────┐
│ HOOKS    │    │COMPONENTS│   │ SERVICES │  │  TYPES   │
│          │    │          │   │          │  │          │
│ Custom   │◄───┤ UI       │   │ API      │  │ TS Types │
│ Business │    │ Building │   │ Layer    │  │          │
│ Logic    │    │ Blocks   │   │          │  │          │
└────┬─────┘    └──────────┘   └────┬─────┘  └──────────┘
     │                               │
     └───────────┬───────────────────┘
                 │
                 ▼
          ┌─────────────┐
          │   LIB       │
          │  Utilities  │
          └─────────────┘
```

## 🔄 Data Flow

### Search Flow

```
User Input → SearchForm Component
    ↓
useSearch Hook
    ↓
searchService.fetchSearchResults()
    ↓
API Call (fetch)
    ↓
← Response
    ↓
State Update (results, total)
    ↓
SearchResults Component → UI Update
```

### Error Handling Flow

```
API Error → searchService throws SearchError
    ↓
useSearch catches error
    ↓
Re-throws to page component
    ↓
useToast.showToast()
    ↓
ToastContainer displays notification
    ↓
Auto-dismiss after 5 seconds
```

## 📦 Module Responsibilities

### `/app` - Pages

- **page.tsx**: Main search page orchestration
- **layout.tsx**: Root layout and providers
- **globals.css**: Global styles

### `/components` - UI Components

- **SearchForm**: Search input with autocomplete dropdown
- **SearchResults**: Results list with highlighted terms
- **SuggestionList**: Autocomplete suggestions dropdown
- **Toast**: Notification system
- **ui/**: Base components from shadcn/ui

### `/hooks` - Business Logic

- **useSearch**: Search state and API calls
- **useSuggestions**: Autocomplete logic and filtering
- **useToast**: Toast notification management

### `/services` - API Layer

- **searchService**:
  - `fetchSearchResults()`: Get search results
  - `fetchSuggestions()`: Get autocomplete suggestions
  - Error handling with custom `SearchError`

### `/lib` - Utilities

- **utils.ts**: General utilities (cn function)
- **highlight.ts**: Text highlighting for search terms

### `/types` - Type Definitions

- **search.ts**: All search-related TypeScript types

### `/constants` - Configuration

- **api.ts**: API endpoints and configuration

## 🎯 Design Patterns

### 1. **Separation of Concerns**

- UI components focus on presentation
- Hooks handle business logic
- Services manage API communication

### 2. **Custom Hooks Pattern**

- Encapsulate reusable stateful logic
- Clean component code
- Easy to test independently

### 3. **Service Layer Pattern**

- Centralized API calls
- Consistent error handling
- Easy to mock for testing

### 4. **Composition Pattern**

- Small, focused components
- Reusable building blocks
- Clear component hierarchy

## 🧪 Testing Strategy

### Unit Tests

- **Utilities**: Pure function testing
- **Services**: Mocked fetch calls
- **Hooks**: React Testing Library hooks
- **Components**: Component behavior testing

### Test Files Location

- Colocated with source: `__tests__` directory next to source files
- Example: `src/hooks/__tests__/useSearch.test.ts`

## 🚀 Performance Considerations

1. **useMemo**: Query term parsing memoized
2. **useCallback**: Stable function references
3. **Lazy Evaluation**: Suggestions only computed when needed
4. **Debouncing**: Could be added for real API calls
5. **Code Splitting**: Next.js automatic code splitting

## 🔐 Error Handling Strategy

1. **API Level**: Custom `SearchError` class
2. **Hook Level**: Catch and re-throw with state updates
3. **Component Level**: Display user-friendly messages
4. **Graceful Degradation**: Optional features fail silently

## 📊 State Management

### Local State (useState)

- Query input
- UI state (open/closed, active indices)

### Custom Hooks State

- Search results, loading, errors
- Suggestions data
- Toast notifications

### No Global State Needed

- Simple application scope
- Component-level state sufficient
- Props drilling minimal

## 🎨 Styling Approach

- **TailwindCSS**: Utility-first styling
- **shadcn/ui**: Pre-built accessible components
- **CSS-in-JS**: None (keeping it simple)
- **Responsive**: Mobile-first design
