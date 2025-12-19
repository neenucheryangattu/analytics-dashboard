interface FilterInputProps {
  id: string;
  label: string;
  type: 'text' | 'number' | 'date';
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  min?: number;
}

export function FilterInput({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  min,
}: FilterInputProps) {
  return (
    <div className="filter-group">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        min={min}
      />
    </div>
  );
}

