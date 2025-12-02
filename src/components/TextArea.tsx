interface TextAreaProps {
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  label: string;
}

export function TextArea({ 
  value, 
  onChange, 
  placeholder, 
  readOnly = false, 
  label 
}: TextAreaProps) {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange && !readOnly) {
      onChange(e.target.value);
    }
  };

  const bgColor = readOnly ? 'bg-slate-100' : 'bg-white';

  return (
    <div className="flex flex-col h-full">
      <label 
        htmlFor={`textarea-${label.toLowerCase().replace(/\s+/g, '-')}`}
        className="text-sm font-medium text-slate-700 mb-2"
      >
        {label}
      </label>
      <textarea
        id={`textarea-${label.toLowerCase().replace(/\s+/g, '-')}`}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        readOnly={readOnly}
        aria-label={label}
        aria-readonly={readOnly}
        className={`
          flex-1 w-full p-3 sm:p-4 rounded-lg border border-slate-300
          ${bgColor}
          text-slate-900 text-sm sm:text-base
          focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent
          resize-none
          min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]
          ${readOnly ? 'cursor-default' : ''}
        `}
      />
    </div>
  );
}
