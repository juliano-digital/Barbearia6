import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'

interface DialogProps {
  open: boolean
  title: string
  description?: string
  onOpenChange: (open: boolean) => void
  children: ReactNode
}

export function Dialog({ open, title, description, onOpenChange, children }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      className="dialog-backdrop"
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          onOpenChange(false)
        }
      }}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div className="dialog">
        <header className="dialog__header">
          <div className="stack" style={{ gap: '0.35rem' }}>
            <h2 className="dialog__title" id={titleId}>
              {title}
            </h2>
            {description && (
              <p className="muted" id={descriptionId}>
                {description}
              </p>
            )}
          </div>
          <Button
            className="dialog__close"
            variant="ghost"
            size="small"
            aria-label="Fechar diálogo"
            onClick={() => onOpenChange(false)}
          >
            ×
          </Button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
