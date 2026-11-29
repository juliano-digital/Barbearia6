import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '@/lib/cx'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AlertVariant
  title?: string
  children: ReactNode
}

export function Alert({ variant = 'info', title, className, children, ...props }: AlertProps) {
  return (
    <div
      className={cx('alert', `alert--${variant}`, className)}
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      {...props}
    >
      <div className="alert__content">
        {title && <p className="alert__title">{title}</p>}
        <div className="alert__description">{children}</div>
      </div>
    </div>
  )
}

interface ToastProps extends Omit<AlertProps, 'className'> {
  onDismiss?: () => void
}

export function Toast({ onDismiss, children, ...props }: ToastProps) {
  return (
    <div className="toast-region" role="region" aria-label="Notificações">
      <Alert className="toast" {...props}>
        {children}
        {onDismiss && (
          <button
            className="toast__dismiss"
            type="button"
            aria-label="Dispensar notificação"
            onClick={onDismiss}
          >
            ×
          </button>
        )}
      </Alert>
    </div>
  )
}
