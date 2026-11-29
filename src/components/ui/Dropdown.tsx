import { useRef, type ReactNode } from 'react'
import { cx } from '@/lib/cx'

export interface DropdownOption {
  label: string
  onSelect: () => void
  disabled?: boolean
}

interface DropdownProps {
  label: string
  options: DropdownOption[]
  className?: string
  children?: ReactNode
}

export function Dropdown({ label, options, className, children }: DropdownProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null)

  return (
    <details className={cx('dropdown', className)} ref={detailsRef}>
      <summary className="button button--secondary dropdown__trigger">
        {label}
        <span aria-hidden="true">⌄</span>
      </summary>
      <div className="dropdown__content">
        {children}
        {options.map((option) => (
          <button
            className="dropdown__item"
            key={option.label}
            type="button"
            disabled={option.disabled}
            onClick={() => {
              option.onSelect()
              if (detailsRef.current) detailsRef.current.open = false
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </details>
  )
}
