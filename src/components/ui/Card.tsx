import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '@/lib/cx'

interface CardProps extends HTMLAttributes<HTMLElement> {
  interactive?: boolean
  children: ReactNode
}

interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function Card({ interactive = false, className, children, ...props }: CardProps) {
  return (
    <article className={cx('card', interactive && 'card--interactive', className)} {...props}>
      {children}
    </article>
  )
}

export function CardHeader({ className, children, ...props }: CardSectionProps) {
  return (
    <div className={cx('card__header', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx('card__title', className)} {...props} />
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('card__description', className)} {...props} />
}

export function CardContent({ className, children, ...props }: CardSectionProps) {
  return (
    <div className={cx('card__content', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }: CardSectionProps) {
  return (
    <div className={cx('card__footer', className)} {...props}>
      {children}
    </div>
  )
}
