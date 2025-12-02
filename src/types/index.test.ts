import { describe, it, expect } from 'vitest'
import type { ToneOption, TranslationRequest } from './index'

describe('Type definitions', () => {
  it('should allow valid tone options', () => {
    const validTones: ToneOption[] = [
      "Standard Professional",
      "Empathetic but Firm",
      "Passive Aggressive",
      "C-Suite Brevity"
    ]
    
    expect(validTones).toHaveLength(4)
  })

  it('should create valid translation request', () => {
    const request: TranslationRequest = {
      text: "Test text",
      tone: "Standard Professional"
    }
    
    expect(request.text).toBe("Test text")
    expect(request.tone).toBe("Standard Professional")
  })
})
