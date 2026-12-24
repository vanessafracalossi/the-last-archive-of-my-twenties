import { useId } from 'react'
import { MAX_TEXT_LENGTH } from '../../constants/form'

type TextFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  maxLength?: number
  required?: boolean
  disabled?: boolean
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  maxLength = MAX_TEXT_LENGTH,
  required = false,
  disabled = false,
}: TextFieldProps) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-medium uppercase tracking-widest">
        {label}
      </label>

      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className="w-full border-b py-3 font-inter text-lg focus:border-primary focus:outline-none disabled:opacity-60"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
      />
    </div>
  )
}
