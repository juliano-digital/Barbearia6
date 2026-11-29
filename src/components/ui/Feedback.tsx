import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { cx } from '@/lib/cx'

interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'small' | 'medium' | 'large'
  label?: string
}

export function Spinner({
  size = 'medium',
  label = 'Carregando',
  className,
  ...props
}: SpinnerProps) {
  return (
    <span
      className={cx('spinner', size !== 'medium' && `spinner--${size}`, className)}
      role="status"
      aria-label={label}
      {...props}
    />
  )
}

interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  width?: CSSProperties['width']
  height?: CSSProperties['height']
}

export function Skeleton({ width, height, className, style, ...props }: SkeletonProps) {
  return (
    <span
      className={cx('skeleton', className)}
      aria-hidden="true"
      style={{ width, height, ...style }}
      {...props}
    />
  )
}

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  icon?: ReactNode
  children?: ReactNode
  action?: ReactNode
}

export function EmptyState({
  title,
  description,
  icon,
  children,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <section className={cx('empty-state', className)} {...props}>
      {icon && (
        <span className="empty-state__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2>{title}</h2>
      <p className="empty-state__description">{description}</p>
      {children}
      {action}
    </section>
  )
}
