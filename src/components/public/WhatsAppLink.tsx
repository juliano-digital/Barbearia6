import { demoPublicContent } from '@/data/publicContent'

interface WhatsAppLinkProps {
  children: string
  className?: string
}

export function WhatsAppLink({ children, className }: WhatsAppLinkProps) {
  const href = `https://wa.me/${demoPublicContent.site.phoneDigits}`

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${children} pelo WhatsApp`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12.04 2a9.84 9.84 0 0 0-8.42 14.94L2.3 22l5.2-1.36A9.93 9.93 0 1 0 12.04 2Zm0 17.99a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.08.8.82-3-.2-.31a8.12 8.12 0 1 1 6.88 3.82Zm4.45-6.08c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.63-1.2-1.42-1.34-1.66-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
      {children}
    </a>
  )
}
