import { Suspense, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Spinner } from '@/components/ui'
import { WhatsAppLink } from '@/components/public/WhatsAppLink'
import { demoPublicContent, getInstitutionalProfile } from '@/data/publicContent'

interface PublicLayoutProps {
  children?: ReactNode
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
