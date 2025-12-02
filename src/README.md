# Corporate Translator - Source Structure

## Directory Structure

```
src/
├── components/     # React UI components
├── services/       # API integration services (Gemini API)
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
├── test/           # Test setup and utilities
├── App.tsx         # Main application component
├── App.css         # Application-specific styles
├── main.tsx        # Application entry point
└── index.css       # Global styles with Tailwind CSS
```

## Configuration Files

- `.env.local` - Environment variables (API keys) - **Not committed to git**
- `.env.example` - Example environment configuration
- `tailwind.config.js` - Tailwind CSS configuration (Slate/Zinc palette)
- `postcss.config.js` - PostCSS configuration for Tailwind v4
- `vite.config.ts` - Vite and Vitest configuration
- `tsconfig.json` - TypeScript configuration

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Testing

- **Unit Tests**: Vitest + React Testing Library
- **Property-Based Tests**: fast-check (configured for 100+ iterations)
- Test files should be named `*.test.ts` or `*.test.tsx`

## Environment Setup

1. Copy `.env.example` to `.env.local`
2. Add your Google Gemini API key to `.env.local`
3. Get API key from: https://makersuite.google.com/app/apikey
