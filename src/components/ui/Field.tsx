import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { cx } from '@/lib/cx'

interface FieldBaseProps {
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
}

type InputFieldProps = FieldBaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>

type SelectFieldProps = FieldBaseProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
    children: ReactNode
  }

type TextareaFieldProps = FieldBaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>

function FieldMessages({
  id,
  hint,
  error,
}: {
  id: string
  hint: string | undefined
  error: string | undefined
}) {
  return (
    <>
      {hint && !error && (
        <span className="field__hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="field__error" id={`${id}-error`}>
          {error}
        </span>
      )}
    </>
  )
}

function getDescribedBy(id: string, hint?: string, error?: string, describedBy?: string) {
  return [describedBy, hint && !error && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(' ')
}

export function InputField({
  id,
  label,
  hint,
  error,
  className,
  'aria-describedby': describedBy,
  ...inputProps
}: InputFieldProps) {
  return (
    <label className={cx('field', className)} htmlFor={id}>
      <span>{label}</span>
      <input
        className="field__control"
        id={id}
        aria-invalid={Boolean(error)}
        {...inputProps}
        aria-describedby={getDescribedBy(id, hint, error, describedBy) || undefined}
      />
      <FieldMessages id={id} hint={hint} error={error} />
    </label>
  )
}

export function SelectField({
  id,
  label,
  hint,
  error,
  className,
  'aria-describedby': describedBy,
  children,
  ...selectProps
}: SelectFieldProps) {
  return (
    <label className={cx('field', className)} htmlFor={id}>
      <span>{label}</span>
      <select
        className="field__control"
        id={id}
        aria-invalid={Boolean(error)}
        {...selectProps}
        aria-describedby={getDescribedBy(id, hint, error, describedBy) || undefined}
      >
        {children}
      </select>
      <FieldMessages id={id} hint={hint} error={error} />
    </label>
  )
}

export function TextareaField({
  id,
  label,
  hint,
  error,
  className,
  'aria-describedby': describedBy,
  ...textareaProps
}: TextareaFieldProps) {
  return (
    <label className={cx('field', className)} htmlFor={id}>
      <span>{label}</span>
      <textarea
        className="field__control"
        id={id}
        aria-invalid={Boolean(error)}
        {...textareaProps}
        aria-describedby={getDescribedBy(id, hint, error, describedBy) || undefined}
      />
      <FieldMessages id={id} hint={hint} error={error} />
    </label>
  )
}
