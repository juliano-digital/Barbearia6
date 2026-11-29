import { Link } from 'react-router-dom'
import { PageMeta } from '@/components/public/PageMeta'

export function NotFoundPage() {
  return (
    <section className="page-placeholder">
      <PageMeta
        title="Página não encontrada"
        description="A página solicitada não está disponível."
      />
      <h1>Página não encontrada</h1>
      <Link to="/">Voltar para a página inicial</Link>
    </section>
  )
}
