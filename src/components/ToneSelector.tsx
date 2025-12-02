import type { ToneOption } from '../types';

interface ToneSelectorProps {
  selectedTone: ToneOption;
  onToneChange: (tone: ToneOption) => void;
}

const TONE_OPTIONS: ToneOption[] = [
  "Standard Professional",
  "Empathetic but Firm",
  "Passive Aggressive",
  "C-Suite Brevity"
];

export function ToneSelector({ selectedTone, onToneChange }: ToneSelectorProps) {
  return (
    <div className="flex flex-col">
      <label 
        htmlFor="tone-selector"
        className="text-sm font-medium text-slate-700 mb-2"
      >
        Tone
      </label>
      <select
        id="tone-selector"
        value={selectedTone}
        onChange={(e) => onToneChange(e.target.value as ToneOption)}
        aria-label="Select translation tone"
        className="
          w-full p-3 rounded-lg border border-slate-300 bg-white
          text-slate-900 text-base
          focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent
          cursor-pointer
        "
      >
        {TONE_OPTIONS.map((tone) => (
          <option key={tone} value={tone}>
            {tone}
          </option>
        ))}
      </select>
    </div>
  );
}
