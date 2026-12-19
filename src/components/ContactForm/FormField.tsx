import type { ChangeEvent } from 'react'

type FormFieldProps = {
  id: string
  label: string
  value: string
  error: string | undefined
  multiline?: boolean
  type?: 'text' | 'email'
  autoComplete?: string
  placeholder: string
  onChange: (value: string) => void
  onBlur: () => void
}

export function FormField({
  id,
  label,
  value,
  error,
  multiline = false,
  type = 'text',
  autoComplete = 'off',
  placeholder,
  onChange,
  onBlur,
}: FormFieldProps) {
  const errorId = `${id}-error`
  const hasError = error !== undefined
  const className = hasError ? 'form-field__control form-field__control--invalid' : 'form-field__control'

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(event.target.value)
  }

  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          className={className}
          rows={6}
          value={value}
          placeholder={placeholder}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          onChange={handleChange}
          onBlur={onBlur}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          className={className}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          onChange={handleChange}
          onBlur={onBlur}
        />
      )}
      {hasError ? (
        <p id={errorId} className="form-field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
