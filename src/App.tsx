import { useState } from 'react'
import { Header } from './components/Header'
import { TextArea } from './components/TextArea'
import { ToneSelector } from './components/ToneSelector'
import { TranslateButton } from './components/TranslateButton'
import { CopyButton } from './components/CopyButton'
import { TranslatorContainer, InputPanel, OutputPanel } from './components/TranslatorContainer'
import type { ToneOption } from './types'
import { translate, GeminiAPIError } from './services/geminiService'

function App() {
  // State management - Requirements: 1.1, 2.4, 3.1
  const [rawInput, setRawInput] = useState<string>('')
  const [translatedOutput, setTranslatedOutput] = useState<string>('')
  const [selectedTone, setSelectedTone] = useState<ToneOption>('Standard Professional')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  // Translation handler - will be implemented in subtask 5.2
  const handleTranslate = async () => {
    // Requirement 3.2: Validate input is non-empty
    if (!rawInput.trim()) {
      setError('Please enter some text to translate')
      setTimeout(() => setError(null), 5000)
      return
    }

    // Requirement 3.3: Set loading state
    setIsLoading(true)
    setError(null)

    try {
      // Requirement 3.1: Send request to API
      const response = await translate({
        text: rawInput,
        tone: selectedTone
      })

      // Requirement 3.4: Update output with response
      setTranslatedOutput(response.translatedText)
    } catch (err) {
      // Requirement 3.5: Handle errors
      if (err instanceof GeminiAPIError) {
        setError(err.message)
      } else {
        setError('An unexpected error occurred during translation.')
      }
      setTimeout(() => setError(null), 5000)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Header />
        
        <TranslatorContainer>
          {/* Input Panel */}
          <InputPanel>
            <TextArea
              value={rawInput}
              onChange={setRawInput}
              placeholder="Paste your angry email draft here..."
              label="Raw Input"
            />
          </InputPanel>

          {/* Output Panel */}
          <OutputPanel>
            <TextArea
              value={translatedOutput}
              readOnly={true}
              label="Professional Translation"
            />
            <CopyButton 
              text={translatedOutput}
              disabled={!translatedOutput}
            />
          </OutputPanel>
        </TranslatorContainer>

        {/* Controls - Responsive: centered on mobile, max-width on larger screens */}
        <div className="mt-6 sm:mt-8 max-w-md mx-auto flex flex-col gap-4">
          <ToneSelector
            selectedTone={selectedTone}
            onToneChange={setSelectedTone}
          />
          <TranslateButton
            onClick={handleTranslate}
            disabled={!rawInput.trim()}
            isLoading={isLoading}
          />
        </div>

        {/* Error Display */}
        {error && (
          <div 
            className="mt-4 max-w-md mx-auto p-4 bg-red-50 border border-red-200 rounded-lg"
            role="alert"
          >
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
