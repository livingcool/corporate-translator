import { Loader2 } from 'lucide-react';

interface TranslateButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading: boolean;
}

export function TranslateButton({ onClick, disabled, isLoading }: TranslateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      aria-label={isLoading ? "Translating..." : "Translate"}
      aria-busy={isLoading}
      className="
        w-full px-6 py-3 rounded-lg
        bg-slate-700 hover:bg-slate-800
        text-white font-medium text-base
        focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors duration-200
        flex items-center justify-center gap-2
      "
    >
      {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
      {isLoading ? 'Translating...' : 'Translate'}
    </button>
  );
}
