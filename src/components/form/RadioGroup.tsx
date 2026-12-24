import type { Option } from '../../types/common'

type RadioGroupProps<T extends string> = {
  name: string
  options: Option<T>[]
  value: T | ''
  onChange: (value: T) => void
  required?: boolean
  disabled?: boolean
}

export function RadioGroup<T extends string>({
  name,
  options,
  value,
  onChange,
  required = false,
  disabled = false,
}: RadioGroupProps<T>) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {options.map((option) => (
        <label
          key={option.value}
          className={`
            flex min-h-11 flex-1 items-center justify-center border px-4 py-3 text-sm uppercase
            has-checked:border-primary has-checked:text-primary has-checked:bg-primary/25
            has-focus-visible:ring-2 has-focus-visible:ring-primary
            has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background
            ${
              disabled
                ? 'cursor-not-allowed opacity-60'
                : 'cursor-pointer hover:bg-background'
            }
          `}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only"
            required={required}
            disabled={disabled}
          />

          {option.label}
        </label>
      ))}
    </div>
  )
}
