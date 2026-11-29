import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '@/lib/cx'

export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'brand'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  children: ReactNode
}

export function Badge({ variant = 'neutral', className, children, ...props }: BadgeProps) {
  return (
    <span className={cx('badge', `badge--${variant}`, className)} {...props}>
      {children}
    </span>
  )
}
