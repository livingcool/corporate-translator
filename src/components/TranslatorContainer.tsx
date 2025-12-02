import type { ReactNode } from 'react'

interface TranslatorContainerProps {
  children: ReactNode
}

interface PanelProps {
  children: ReactNode
}

/**
 * Main container for the translator layout
 * Requirements 7.2, 7.3: Responsive layout - side-by-side on desktop, stacked on mobile
 */
export function TranslatorContainer({ children }: TranslatorContainerProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {children}
    </div>
  )
}

/**
 * Input panel wrapper
 * Requirements 7.2, 7.3: Provides consistent styling for input section
 */
export function InputPanel({ children }: PanelProps) {
  return (
    <div className="flex flex-col gap-4">
      {children}
    </div>
  )
}

/**
 * Output panel wrapper
 * Requirements 7.2, 7.3: Provides consistent styling for output section
 */
export function OutputPanel({ children }: PanelProps) {
  return (
    <div className="flex flex-col gap-4">
      {children}
    </div>
  )
}
