import { Suspense, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Spinner } from '@/components/ui'
import { WhatsAppLink } from '@/components/public/WhatsAppLink'
import { demoPublicContent, getInstitutionalProfile } from '@/data/publicContent'

interface PublicLayoutProps {
  children?: ReactNode
}

const mobileTabs = [
  { to: '/', label: 'Início', icon: 'home' },
  { to: '/loja', label: 'Loja', icon: 'store' },
  { to: '/servicos', label: 'Serviços', icon: 'scissors' },
  { to: '/profissionais', label: 'Equipe', icon: 'team' },
  { to: '/sobre', label: 'Sobre', icon: 'about' },
  { to: '/galerias', label: 'Galeria', icon: 'gallery' },
  { to: '/contato', label: 'Contato', icon: 'contact' },
  { to: '/agendar', label: 'Agendar', icon: 'calendar' },
] as const

type MobileTabIconName = (typeof mobileTabs)[number]['icon']

function MobileTabIcon({ name }: { name: MobileTabIconName }) {
  const icons: Record<MobileTabIconName, ReactNode> = {
    home: (
      <>
        <path d="m3.5 10 8.5-7 8.5 7" />
        <path d="M5.5 9v11h13V9M9.5 20v-6h5v6" />
      </>
    ),
    store: (
      <>
        <path d="M4 9.5h16l-1.2-6h-13zM5.5 9.5V21h13V9.5" />
        <path d="M9 21v-6h6v6M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
      </>
    ),
    scissors: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="m8 8 12 12M8 16 20 4M12 12l8 8" />
      </>
    ),
    team: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1zM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V20h-3" />
      </>
    ),
    about: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    gallery: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m4 17 5-5 3.5 3.5 2.5-2.5 5 5" />
      </>
    ),
    contact: (
      <>
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z" />
        <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h2M15 14h1" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="20"
    >
      {icons[name]}
    </svg>
  )
}

export function PublicLayout({ children }: PublicLayoutProps) {
  const [site, setSite] = useState(demoPublicContent.site)

  useEffect(() => {
    getInstitutionalProfile()
      .then((profile) => { if (profile) setSite(profile) })
      .catch(() => {
        // Preserve the known institutional fallback while Supabase is unavailable.
      })
  }, [])

  return (
    <div className="site-shell">
      {import.meta.env.DEV && (
        <div className="demo-banner" role="status">
          Conteúdo provisório: serviços, equipe, produtos e galerias ainda não foram cadastrados.
        </div>
      )}
      <header className="site-header">
        <div className="site-header__inner container">
          <Link to="/" aria-label="Barbearia Kratos — início">
            <span className="brand">
              <span className="brand__mark" aria-hidden="true">
                K
              </span>
              Barbearia Kratos
            </span>
          </Link>
          <nav className="site-nav" aria-label="Navegação principal">
            <NavLink className="site-nav__link" to="/" end>
              Home
            </NavLink>
            <NavLink className="site-nav__link" to="/loja">
              Loja
            </NavLink>
            <NavLink className="site-nav__link" to="/servicos">
              Serviços
            </NavLink>
            <NavLink className="site-nav__link" to="/profissionais">
              Equipe
            </NavLink>
            <NavLink className="site-nav__link" to="/sobre">
              Sobre nós
            </NavLink>
            <NavLink className="site-nav__link" to="/galerias">
              Galerias
            </NavLink>
            <NavLink className="site-nav__link" to="/contato">
              Contato
            </NavLink>
          </nav>
          <Link className="button button--primary site-header__action" to="/agendar">
            Solicitar horário
          </Link>
        </div>
      </header>
      <nav className="mobile-tab-bar" aria-label="Navegação mobile">
        {mobileTabs.map((tab) => (
          <NavLink
            aria-label={tab.label}
            className="mobile-tab-bar__link"
            end={tab.to === '/'}
            key={tab.to}
            title={tab.label}
            to={tab.to}
          >
            <MobileTabIcon name={tab.icon} />
            <span>{tab.label}</span>
          </NavLink>
        ))}
      </nav>
      <main className="site-main container">
        <Suspense
          fallback={
            <div className="route-loading" role="status" aria-label="Carregando página">
              <Spinner />
            </div>
          }
        >
          {children ?? <Outlet />}
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="site-footer__inner container">
          <div className="site-footer__brand">
            <span className="brand">
              <span className="brand__mark" aria-hidden="true">
                K
              </span>
              {site.name}
            </span>
            <p>{site.address}</p>
            <p>{site.openingHours}</p>
          </div>
          <nav className="site-footer__links" aria-label="Links institucionais">
            <Link to="/sobre">Sobre nós</Link>
            <Link to="/contato">Contato</Link>
            <Link to="/privacidade">Privacidade</Link>
            <Link to="/termos">Termos de uso</Link>
            <Link to="/cancelamentos">Cancelamentos</Link>
            <Link to="/entrega-e-devolucao">Entrega e devoluções</Link>
            <span>Instagram: perfil não informado</span>
          </nav>
          <WhatsAppLink className="text-link" children="Fale pelo WhatsApp" />
        </div>
      </footer>
    </div>
  )
}
