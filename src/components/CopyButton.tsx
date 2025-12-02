import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CopyButtonProps {
  text: string;
  disabled: boolean;
}

export function CopyButton({ text, disabled }: CopyButtonProps) {
  const [copySuccess, setCopySuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setError(null);
      
      // Reset success state after 2 seconds
      setTimeout(() => {
        setCopySuccess(false);
      }, 2000);
    } catch (err) {
      setError('Failed to copy to clipboard');
      setTimeout(() => {
        setError(null);
      }, 3000);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={handleCopy}
        disabled={disabled}
        aria-label={copySuccess ? "Copied to clipboard" : "Copy to clipboard"}
        className="
          px-4 py-2 rounded-lg
          bg-slate-700 hover:bg-slate-800
          text-white text-sm font-medium
          focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors duration-200
          flex items-center gap-2
        "
      >
        {copySuccess ? (
          <>
            <Check className="w-4 h-4" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            Copy to Clipboard
          </>
        )}
      </button>
      {error && (
        <span className="text-xs text-red-600" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
