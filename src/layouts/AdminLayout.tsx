import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { Spinner } from '@/components/ui'

const adminLinks = [
  ['Agendamentos', '/admin/agendamentos'],
  ['Serviços', '/admin/servicos'],
  ['Profissionais', '/admin/profissionais'],
  ['Produtos', '/admin/produtos'],
  ['Categorias', '/admin/categorias'],
  ['Estoque', '/admin/estoque'],
  ['Pedidos', '/admin/pedidos'],
  ['Páginas', '/admin/paginas'],
  ['Conteúdo', '/admin/conteudo'],
  ['Imagens', '/admin/imagens'],
  ['Institucional', '/admin/institucional'],
  ['Configurações', '/admin/configuracoes'],
  ['Usuários', '/admin/usuarios'],
] as const

export function AdminLayout() {
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    if (!supabase) { queueMicrotask(() => setLoading(false)); return }
    const client = supabase
    client.auth.getSession().then(async ({ data }) => {
      if (!data.session) { setLoading(false); return }
      const { data: profile, error } = await client
        .from('admin_profiles')
        .select('active')
        .eq('id', data.session.user.id)
        .maybeSingle()
      setAuthorized(!error && Boolean(profile?.active))
      setLoading(false)
    })
  }, [])

  if (!isSupabaseConfigured) return <div className="admin-login"><div className="admin-config-error"><h1>Acesso administrativo indisponível</h1><p>Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY e aplique as migrações.</p><Link className="text-link" to="/">Voltar ao site</Link></div></div>
  if (loading) return <div className="admin-login"><Spinner size="large" label="Validando acesso" /></div>
  if (!authorized) return <Navigate to="/admin/login" replace />

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="brand" to="/admin">
          <span className="brand__mark" aria-hidden="true">
            K
          </span>
          Kratos <span className="muted">Admin</span>
        </Link>
        <nav className="admin-sidebar__nav" aria-label="Navegação administrativa">
          <NavLink className="admin-nav__link" to="/admin" end>
            Visão geral
          </NavLink>
          {adminLinks.map(([label, path]) => (
            <NavLink className="admin-nav__link" key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <span>Área administrativa</span>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
