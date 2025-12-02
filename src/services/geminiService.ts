import type { TranslationRequest, TranslationResponse } from '../types';

/**
 * Constructs the prompt for the Gemini API following the exact format specified in requirements.
 * 
 * @param text - The raw input text to be translated
 * @param tone - The selected tone for the translation
 * @returns The formatted prompt string
 * 
 * Requirements: 6.1, 6.2, 6.3
 */
export function constructPrompt(text: string, tone: string): string {
  return `Rewrite the following text to be professional, diplomatic, and corporate-safe, matching the tone '${tone}'. Do not add conversational filler. Text to rewrite: ${text}`;
}

/**
 * Custom error class for Gemini API errors
 */
export class GeminiAPIError extends Error {
  statusCode?: number;
  originalError?: unknown;

  constructor(
    message: string,
    statusCode?: number,
    originalError?: unknown
  ) {
    super(message);
    this.name = 'GeminiAPIError';
    this.statusCode = statusCode;
    this.originalError = originalError;
  }
}

/**
 * Translates text using the Google Gemini API
 * 
 * @param request - The translation request containing text and tone
 * @returns Promise resolving to the translated text
 * @throws GeminiAPIError for various failure scenarios
 * 
 * Requirements: 6.1, 6.2, 6.3, 8.1, 3.5
 */
export async function translate(request: TranslationRequest): Promise<TranslationResponse> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  // Requirement 8.3: Handle missing API key
  if (!apiKey) {
    throw new GeminiAPIError(
      'API key is missing. Please configure VITE_GEMINI_API_KEY in your environment.',
      401
    );
  }

  const prompt = constructPrompt(request.text, request.tone);
  // Using gemini-2.5-flash as it's the current stable model
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const requestBody = {
    contents: [{
      parts: [{
        text: prompt
      }]
    }]
  };

  try {
    // Requirement 8.1: Include authentication credentials
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    // Requirement 3.5: Handle authentication errors
    if (response.status === 401 || response.status === 403) {
      throw new GeminiAPIError(
        'API authentication failed. Please check your API key configuration.',
        response.status
      );
    }

    // Requirement 3.5: Handle rate limiting
    if (response.status === 429) {
      throw new GeminiAPIError(
        'Rate limit exceeded. Please wait a moment and try again.',
        response.status
      );
    }

    // Requirement 3.5: Handle server errors
    if (response.status >= 500) {
      throw new GeminiAPIError(
        'Translation service is temporarily unavailable. Please try again later.',
        response.status
      );
    }

    // Handle other non-OK responses
    if (!response.ok) {
      throw new GeminiAPIError(
        'Translation failed. Please try again.',
        response.status
      );
    }

    const data = await response.json();

    // Extract the translated text from the Gemini API response
    const translatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!translatedText) {
      throw new GeminiAPIError(
        'Invalid response from translation service.',
        response.status
      );
    }

    return {
      translatedText: translatedText.trim()
    };

  } catch (error) {
    // Requirement 3.5: Handle network errors
    if (error instanceof GeminiAPIError) {
      throw error;
    }

    // Network failures, timeouts, etc.
    if (error instanceof TypeError || (error as Error).message?.includes('fetch')) {
      throw new GeminiAPIError(
        'Unable to connect to translation service. Please check your connection.',
        undefined,
        error
      );
    }

    // Unknown errors
    throw new GeminiAPIError(
      'An unexpected error occurred during translation.',
      undefined,
      error
    );
  }
}
