import { describe, it } from 'vitest'
import * as fc from 'fast-check'

describe('fast-check setup', () => {
  it('should run property-based tests', () => {
    fc.assert(
      fc.property(fc.integer(), (n) => {
        return n + 0 === n
      }),
      { numRuns: 100 }
    )
  })

  it('should generate strings', () => {
    fc.assert(
      fc.property(fc.string(), (s) => {
        return s.length >= 0
      }),
      { numRuns: 100 }
    )
  })
})
