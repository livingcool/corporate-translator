# Design Document

## Overview

The Corporate Translator is a single-page React application built with Vite that provides a clean, intuitive interface for transforming raw emotional text into professional corporate language. The application uses the Google Gemini API for text transformation and is designed to be fully client-side with responsive design principles.

The architecture follows a component-based approach with clear separation between UI components, state management, and API integration. The application prioritizes simplicity and user experience with immediate visual feedback and minimal configuration.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              React Application (Vite)                  │  │
│  │                                                         │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐ │  │
│  │  │   App.tsx    │  │  Components  │  │   Hooks     │ │  │
│  │  │  (Main)      │  │  - Header    │  │  - useAPI   │ │  │
│  │  │              │  │  - TextArea  │  │  - useCopy  │ │  │
│  │  │              │  │  - Controls  │  │             │ │  │
│  │  └──────────────┘  └──────────────┘  └─────────────┘ │  │
│  │                                                         │  │
│  │  ┌──────────────────────────────────────────────────┐ │  │
│  │  │           API Service Layer                       │ │  │
│  │  │           - geminiService.ts                      │ │  │
│  │  └──────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            ▼
                  ┌──────────────────┐
                  │   Gemini API     │
                  │  (Google Cloud)  │
                  └──────────────────┘
```

### Technology Stack

- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (Slate/Zinc palette)
- **Icons**: Lucide-React
- **API**: Google Gemini API (via fetch)
- **State Management**: React useState hooks (no external state library needed)

## Components and Interfaces

### Component Structure

```
App.tsx
├── Header.tsx
├── TranslatorContainer.tsx
│   ├── InputPanel.tsx
│   │   └── TextArea.tsx (raw input)
│   ├── ControlPanel.tsx
│   │   ├── ToneSelector.tsx
│   │   └── TranslateButton.tsx
│   └── OutputPanel.tsx
│       ├── TextArea.tsx (translated output)
│       └── CopyButton.tsx
```

### Key Interfaces

```typescript
// Core data types
interface TranslationRequest {
  text: string;
  tone: ToneOption;
}

interface TranslationResponse {
  translatedText: string;
}

type ToneOption = 
  | "Standard Professional"
  | "Empathetic but Firm"
  | "Passive Aggressive"
  | "C-Suite Brevity";

interface AppState {
  rawInput: string;
  translatedOutput: string;
  selectedTone: ToneOption;
  isLoading: boolean;
  error: string | null;
}

// API Service
interface GeminiService {
  translate(request: TranslationRequest): Promise<TranslationResponse>;
}

// Component Props
interface TextAreaProps {
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  label: string;
}

interface ToneSelectorProps {
  selectedTone: ToneOption;
  onToneChange: (tone: ToneOption) => void;
}

interface CopyButtonProps {
  text: string;
  disabled: boolean;
}
```

## Data Models

### Application State

The application maintains a simple state model using React hooks:

```typescript
const [rawInput, setRawInput] = useState<string>("");
const [translatedOutput, setTranslatedOutput] = useState<string>("");
const [selectedTone, setSelectedTone] = useState<ToneOption>("Standard Professional");
const [isLoading, setIsLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);
const [copySuccess, setCopySuccess] = useState<boolean>(false);
```

### API Configuration

```typescript
interface GeminiConfig {
  apiKey: string;
  model: string; // e.g., "gemini-pro"
  endpoint: string;
}
```

The API key will be stored in environment variables (`.env.local`) and accessed via `import.meta.env.VITE_GEMINI_API_KEY`.

## Data Flow

1. **User Input Flow**:
   - User types in input textarea → `rawInput` state updates
   - User selects tone → `selectedTone` state updates

2. **Translation Flow**:
   - User clicks "Translate" button
   - Validation: Check if `rawInput` is non-empty
   - Set `isLoading = true`
   - Call `geminiService.translate({ text: rawInput, tone: selectedTone })`
   - On success: Update `translatedOutput`, set `isLoading = false`
   - On error: Update `error` state, set `isLoading = false`

3. **Copy Flow**:
   - User clicks "Copy to Clipboard" button
   - Call `navigator.clipboard.writeText(translatedOutput)`
   - Set `copySuccess = true` for 2 seconds
   - Reset `copySuccess = false`


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Input text preservation
*For any* text string entered or pasted into the input area, the displayed value should exactly match the input without modification or truncation.
**Validates: Requirements 1.2, 1.4**

### Property 2: Tone selection updates state
*For any* tone option selected from the dropdown, the application state should update to reflect that selection and the dropdown should close.
**Validates: Requirements 2.3**

### Property 3: Translation triggers API call with correct parameters
*For any* non-empty input text and any selected tone, clicking the translate button should result in an API call containing both the input text and the selected tone.
**Validates: Requirements 3.1**

### Property 4: Loading state during API requests
*For any* API request in progress, the application should display visual feedback indicating the processing status until the request completes or fails.
**Validates: Requirements 3.3**

### Property 5: API response display
*For any* successful API response containing translated text, the application should display that text in the output area.
**Validates: Requirements 3.4, 4.2**

### Property 6: Error handling for failed requests
*For any* failed API request, the application should display an error message to the user and maintain the current state.
**Validates: Requirements 3.5**

### Property 7: Output area read-only enforcement
*For any* text displayed in the output area, the user should be unable to directly edit that text.
**Validates: Requirements 4.4**

### Property 8: Copy button visibility
*For any* non-empty output text, the copy to clipboard button should be visible and enabled.
**Validates: Requirements 5.1**

### Property 9: Clipboard copy accuracy
*For any* translated text in the output area, clicking the copy button should result in the system clipboard containing exactly that text.
**Validates: Requirements 5.2**

### Property 10: Copy feedback indication
*For any* successful copy operation, the application should provide visual feedback confirming the action.
**Validates: Requirements 5.3**

### Property 11: Prompt format correctness
*For any* input text and selected tone, the constructed API prompt should follow the exact format: "Rewrite the following text to be professional, diplomatic, and corporate-safe, matching the tone '${selectedTone}'. Do not add conversational filler. Text to rewrite: ${userText}" with the complete input text included.
**Validates: Requirements 6.1, 6.2, 6.3**

### Property 12: API authentication headers
*For any* API request to the Gemini service, the request should include valid authentication credentials in the headers.
**Validates: Requirements 8.1**

## Error Handling

### Error Categories

1. **User Input Errors**
   - Empty input when attempting translation
   - Handling: Prevent API call, optionally show validation message

2. **API Errors**
   - Network failures (timeout, no connection)
   - Authentication errors (invalid/missing API key)
   - Rate limiting (429 status)
   - Server errors (5xx status)
   - Handling: Display user-friendly error messages, maintain application state, allow retry

3. **Browser API Errors**
   - Clipboard API not available or permission denied
   - Handling: Fallback to manual copy instruction or show error message

### Error Display Strategy

- Errors should be displayed in a non-intrusive toast/notification component
- Error messages should be clear and actionable
- Errors should auto-dismiss after 5 seconds or be manually dismissible
- The application should remain functional after errors (no crashes)

### Error Message Examples

```typescript
const ERROR_MESSAGES = {
  EMPTY_INPUT: "Please enter some text to translate",
  API_NETWORK: "Unable to connect to translation service. Please check your connection.",
  API_AUTH: "API authentication failed. Please check your API key configuration.",
  API_RATE_LIMIT: "Rate limit exceeded. Please wait a moment and try again.",
  API_GENERIC: "Translation failed. Please try again.",
  CLIPBOARD_FAILED: "Failed to copy to clipboard. Please copy manually.",
};
```

## Testing Strategy

### Unit Testing

The application will use **Vitest** as the testing framework with **React Testing Library** for component testing.

**Unit Test Coverage:**

1. **Component Rendering Tests**
   - Verify initial UI elements render correctly (header, textareas, buttons)
   - Test responsive layout behavior at different viewport sizes
   - Verify placeholder text and default values

2. **User Interaction Tests**
   - Test input text changes update state
   - Test tone selector changes update state
   - Test button click handlers are called
   - Test form validation (empty input prevention)

3. **API Service Tests**
   - Test prompt construction with various inputs
   - Test API request formatting
   - Test error handling for different failure scenarios
   - Mock fetch calls to verify request structure

4. **Clipboard Tests**
   - Test copy functionality with mocked clipboard API
   - Test copy feedback display

### Property-Based Testing

The application will use **fast-check** for property-based testing in JavaScript/TypeScript.

**Property Test Configuration:**
- Each property test should run a minimum of 100 iterations
- Tests should use appropriate generators for different data types
- Each test must reference its corresponding correctness property from this design document

**Property Test Coverage:**

1. **Input Handling Properties**
   - Generate random strings (including special characters, unicode, very long strings)
   - Verify input preservation and editability

2. **Tone Selection Properties**
   - Generate random tone selections
   - Verify state updates correctly

3. **API Integration Properties**
   - Generate random input text and tone combinations
   - Verify prompt format is always correct
   - Verify API calls include proper authentication

4. **Output Display Properties**
   - Generate random API responses
   - Verify output display and read-only enforcement

5. **Copy Functionality Properties**
   - Generate random output text
   - Verify clipboard contents match exactly

**Test Tagging Format:**
Each property-based test must include a comment tag in this format:
```typescript
// **Feature: corporate-translator, Property 1: Input text preservation**
```

### Integration Testing

While the focus is on unit and property tests, key integration scenarios to validate:

1. **End-to-End Translation Flow**
   - User enters text → selects tone → clicks translate → sees output → copies to clipboard
   - Verify state transitions and UI updates throughout the flow

2. **Error Recovery Flow**
   - Trigger API error → verify error display → retry → verify success

### Test Organization

```
src/
├── components/
│   ├── Header.test.tsx
│   ├── TextArea.test.tsx
│   ├── ToneSelector.test.tsx
│   ├── CopyButton.test.tsx
│   └── TranslateButton.test.tsx
├── services/
│   ├── geminiService.test.ts
│   └── geminiService.properties.test.ts
├── hooks/
│   ├── useTranslation.test.ts
│   └── useTranslation.properties.test.ts
└── App.test.tsx
```

## Implementation Notes

### API Integration Details

**Gemini API Endpoint:**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
```

**Request Format:**
```typescript
{
  contents: [{
    parts: [{
      text: constructedPrompt
    }]
  }]
}
```

**Authentication:**
- API key passed as query parameter: `?key=${API_KEY}`
- Or in header: `x-goog-api-key: ${API_KEY}`

### Environment Configuration

```env
# .env.local
VITE_GEMINI_API_KEY=your_api_key_here
```

### Styling Guidelines

**Color Palette (Tailwind):**
- Background: `bg-slate-50`
- Input area: `bg-white border-slate-300`
- Output area: `bg-slate-100 border-slate-300` (distinct from input)
- Primary button: `bg-slate-700 hover:bg-slate-800 text-white`
- Text: `text-slate-900` (headings), `text-slate-700` (body)

**Typography:**
- Font: System font stack or Inter
- Heading: `text-2xl font-bold`
- Subtitle: `text-sm text-slate-600`
- Body: `text-base`

**Spacing:**
- Container: `max-w-7xl mx-auto px-4 py-8`
- Grid gap: `gap-6`
- Component padding: `p-4`

### Accessibility Considerations

- All interactive elements should have proper ARIA labels
- Keyboard navigation should work for all controls
- Loading states should be announced to screen readers
- Error messages should be associated with relevant form fields
- Color contrast should meet WCAG AA standards

### Performance Considerations

- Debounce input changes if implementing auto-save or character count
- Lazy load Lucide icons if bundle size becomes an issue
- Consider request cancellation if user clicks translate multiple times
- Implement request timeout (e.g., 30 seconds) for API calls

## Future Enhancements

Potential features for future iterations:

1. **History/Favorites**: Save previous translations locally
2. **Batch Processing**: Translate multiple texts at once
3. **Custom Tones**: Allow users to define custom tone instructions
4. **Export Options**: Download translations as text file
5. **Keyboard Shortcuts**: Quick actions (Ctrl+Enter to translate, Ctrl+C to copy)
6. **Character Count**: Display input/output character counts
7. **Comparison Mode**: Highlight differences between input and output
8. **Multiple Languages**: Support translation to different languages, not just tone changes
