# Implementation Plan - MVP Focus

- [x] 1. Set up project structure and dependencies
  - Initialize Vite React TypeScript project
  - Install and configure Tailwind CSS with Slate/Zinc palette
  - Install Lucide-React for icons
  - Install Vitest and React Testing Library for testing
  - Install fast-check for property-based testing
  - Create environment configuration for API key
  - Set up basic folder structure (components, services, hooks, types)
  - _Requirements: 7.4, 7.5_    

- [x] 2. Create core type definitions and interfaces
  - Define TypeScript interfaces for TranslationRequest, TranslationResponse, ToneOption, and AppState
  - Create type definitions for component props
  - Define error message constants
  - _Requirements: 6.1, 6.2, 6.3_

- [x] 3. Implement Gemini API service






  - [x] 3.1 Create geminiService.ts with API integration

    - Implement prompt construction function following the exact format
    - Implement translate function with fetch to Gemini API
    - Add authentication header/query parameter handling
    - Implement error handling for network, auth, and server errors
    - _Requirements: 6.1, 6.2, 6.3, 8.1, 3.5_

  - [ ]* 3.2 Write property test for prompt construction
    - **Property 11: Prompt format correctness**
    - **Validates: Requirements 6.1, 6.2, 6.3**

  - [ ]* 3.3 Write unit tests for API service
    - Test prompt construction with various inputs
    - Test error handling scenarios (network failure, auth failure, rate limiting)
    - Mock fetch calls to verify request structure
    - _Requirements: 6.1, 8.1, 3.5_

- [x] 4. Build UI components






  - [x] 4.1 Create Header component

    - Display title "Corporate Translator" and subtitle "Turn rage into revenue."
    - Apply Tailwind styling with Slate palette
    - _Requirements: 7.1_


  - [x] 4.2 Create TextArea component

    - Accept value, onChange, placeholder, readOnly, and label props
    - Style with Tailwind (distinct backgrounds for input vs output)
    - Implement proper accessibility attributes
    - _Requirements: 1.1, 4.1_

  - [ ]* 4.3 Write property test for input text preservation
    - **Property 1: Input text preservation**
    - **Validates: Requirements 1.2, 1.4**

  - [x] 4.4 Create ToneSelector component


    - Implement dropdown with four tone options
    - Handle selection changes
    - Style with Tailwind
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ]* 4.5 Write property test for tone selection
    - **Property 2: Tone selection updates state**
    - **Validates: Requirements 2.3**


  - [x] 4.6 Create TranslateButton component

    - Implement button with loading state
    - Show loading spinner/text when processing
    - Disable when input is empty or loading
    - _Requirements: 3.1, 3.3_


  - [x] 4.7 Create CopyButton component

    - Implement copy to clipboard functionality using navigator.clipboard API
    - Show success feedback after copy
    - Handle clipboard API errors with fallback message
    - Use Lucide-React icon
    - _Requirements: 5.1, 5.2, 5.3_

  - [ ]* 4.8 Write property test for clipboard copy
    - **Property 9: Clipboard copy accuracy**
    - **Validates: Requirements 5.2**

  - [ ]* 4.9 Write property test for copy feedback
    - **Property 10: Copy feedback indication**
    - **Validates: Requirements 5.3**

- [x] 5. Implement main application logic




  - [x] 5.1 Create App.tsx with state management


    - Set up state hooks for rawInput, translatedOutput, selectedTone, isLoading, error
    - Implement default tone selection ("Standard Professional")
    - Wire up all components with state and handlers
    - _Requirements: 1.1, 2.4, 3.1_

  - [x] 5.2 Implement translation handler


    - Validate input is non-empty before API call
    - Set loading state during API request
    - Handle successful response and update output
    - Handle errors and display error messages
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [ ]* 5.3 Write property test for API call triggering
    - **Property 3: Translation triggers API call with correct parameters**
    - **Validates: Requirements 3.1**

  - [ ]* 5.4 Write property test for loading state
    - **Property 4: Loading state during API requests**
    - **Validates: Requirements 3.3**

  - [ ]* 5.5 Write property test for response display
    - **Property 5: API response display**
    - **Validates: Requirements 3.4, 4.2**

  - [ ]* 5.6 Write property test for error handling
    - **Property 6: Error handling for failed requests**
    - **Validates: Requirements 3.5**

- [x] 6. Implement responsive layout





  - [x] 6.1 Create TranslatorContainer component


    - Implement grid layout with side-by-side panels on desktop
    - Implement stacked layout on mobile using Tailwind responsive classes
    - Add InputPanel and OutputPanel wrappers
    - _Requirements: 7.2, 7.3_

  - [x] 6.2 Apply responsive styling throughout


    - Ensure proper spacing and sizing at different breakpoints
    - Test layout on mobile, tablet, and desktop viewports
    - _Requirements: 7.2, 7.3_
-

- [x] 7. Checkpoint - Ensure core functionality works




  - Ensure all tests pass, ask the user if questions arise.

- [ ]* 8. Write property test for output read-only enforcement
  - **Property 7: Output area read-only enforcement**
  - **Validates: Requirements 4.4**

- [ ]* 9. Write property test for copy button visibility
  - **Property 8: Copy button visibility**
  - **Validates: Requirements 5.1**

- [ ]* 10. Write property test for API authentication
  - **Property 12: API authentication headers**
  - **Validates: Requirements 8.1**

- [ ]* 11. Add error handling and user feedback
  - [ ]* 11.1 Create error notification component
    - Display error messages in a toast/notification
    - Auto-dismiss after 5 seconds
    - Allow manual dismissal
    - _Requirements: 3.5_

  - [ ]* 11.2 Implement validation feedback
    - Show message when trying to translate empty input
    - Provide clear error messages for different failure types
    - _Requirements: 3.2, 3.5, 8.3_

- [ ]* 12. Final polish and accessibility
  - [ ]* 12.1 Add ARIA labels and accessibility attributes
    - Ensure all interactive elements have proper labels
    - Add screen reader announcements for loading and error states
    - Test keyboard navigation
    - _Requirements: 7.4_

  - [ ]* 12.2 Verify styling and visual consistency
    - Ensure color contrast meets WCAG AA standards
    - Verify Slate/Zinc palette is applied consistently
    - Check typography and spacing
    - _Requirements: 7.4_
