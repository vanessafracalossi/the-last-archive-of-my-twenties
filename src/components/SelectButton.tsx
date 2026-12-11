import type { YesNo, Option } from '../types/common'

type SelectButtonProps = {
  name: string
  options: Option<YesNo>[]
  value: YesNo | ''
  onChange: (value: YesNo | '') => void
  required?: boolean
}

export function SelectButton({
  name,
  options,
  value,
  onChange,
  required = false,
}: SelectButtonProps) {
  function toggle(optionValue: YesNo | '') {
    if (value === optionValue) {
      onChange('')
    } else {
      onChange(optionValue)
    }
  }

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {options.map((option) => (
        <label
          key={option.value}
          className="
            flex min-h-11 flex-1 cursor-pointer items-center justify-center border px-4 py-3 text-sm uppercase
            hover:bg-background
            has-checked:border-primary has-checked:text-primary has-checked:bg-primary/25
            has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background
          "
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => toggle(option.value)}
            className="sr-only"
            required={required}
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}
