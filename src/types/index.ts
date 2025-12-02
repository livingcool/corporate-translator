// Core data types for the Corporate Translator application

export interface TranslationRequest {
  text: string;
  tone: ToneOption;
}

export interface TranslationResponse {
  translatedText: string;
}

export type ToneOption =
  | "Standard Professional"
  | "Empathetic but Firm"
  | "Passive Aggressive"
  | "C-Suite Brevity";

export interface AppState {
  rawInput: string;
  translatedOutput: string;
  selectedTone: ToneOption;
  isLoading: boolean;
  error: string | null;
}

export interface GeminiConfig {
  apiKey: string;
  model: string;
  endpoint: string;
}
