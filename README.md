# Corporate Translator 🎯

**Turn rage into revenue.** Transform raw, emotional text into professional, corporate-appropriate language using Google's Gemini AI.

![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Vite](https://img.shields.io/badge/Vite-7.2-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-cyan)

## ✨ Features

- 🎨 **Multiple Tone Options**: Choose from Standard Professional, Empathetic but Firm, Passive Aggressive, or C-Suite Brevity
- ⚡ **Real-time Translation**: Powered by Google Gemini 2.5 Flash API
- 📋 **One-Click Copy**: Copy translated text to clipboard instantly
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🎯 **Clean UI**: Built with Tailwind CSS using a professional Slate/Zinc palette
- ♿ **Accessible**: WCAG AA compliant with proper ARIA labels

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/corporate-translator.git
cd corporate-translator
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

4. Add your Gemini API key to `.env.local`:
```env
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

The project includes:
- Unit tests with Vitest and React Testing Library
- Property-based tests with fast-check
- Type checking with TypeScript

## 🏗️ Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
corporate-translator/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── TextArea.tsx
│   │   ├── ToneSelector.tsx
│   │   ├── TranslateButton.tsx
│   │   ├── CopyButton.tsx
│   │   └── TranslatorContainer.tsx
│   ├── services/            # API integration
│   │   └── geminiService.ts
│   ├── types/               # TypeScript definitions
│   │   └── index.ts
│   ├── test/                # Test setup and utilities
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── .kiro/specs/             # Feature specifications
│   └── corporate-translator/
│       ├── requirements.md  # EARS-compliant requirements
│       ├── design.md        # Architecture and design
│       └── tasks.md         # Implementation plan
└── package.json
```

## 🎯 How It Works

1. **Input**: Enter your raw, emotional text in the input area
2. **Select Tone**: Choose your desired professional tone from the dropdown
3. **Translate**: Click the translate button to process your text
4. **Copy**: Use the copy button to grab your polished, professional text

## 🛠️ Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite (Rolldown)
- **Styling**: Tailwind CSS 4.1
- **Icons**: Lucide React
- **AI**: Google Gemini 2.5 Flash API
- **Testing**: Vitest, React Testing Library, fast-check

## 📝 Tone Options

- **Standard Professional**: Classic corporate communication style
- **Empathetic but Firm**: Balanced approach with understanding and authority
- **Passive Aggressive**: Subtle corporate shade (use responsibly!)
- **C-Suite Brevity**: Direct, executive-level communication

## 🔒 Security

- API keys are stored in `.env.local` (never committed to git)
- All sensitive files are excluded via `.gitignore`
- Client-side only - no backend server required

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Built with [Kiro IDE](https://kiro.ai) using spec-driven development
- Powered by Google's Gemini AI
- UI components styled with Tailwind CSS

---

**Note**: This application requires a valid Google Gemini API key to function. The API key should be kept private and never committed to version control.
