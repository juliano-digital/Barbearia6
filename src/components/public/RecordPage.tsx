import { Link } from 'react-router-dom'
import { Alert, Button, Card, CardContent, EmptyState, Skeleton } from '@/components/ui'
import type { PublicCollection } from '@/data/publicContent'
import { usePublicRecord } from '@/features/content/hooks/usePublicRecord'
import { PageMeta } from '@/components/public/PageMeta'

interface RecordPageProps {
  collection: PublicCollection
  slug: string
  title: string
  listPath: string
}

export function RecordPage({ collection, slug, title, listPath }: RecordPageProps) {
  const { state, retry } = usePublicRecord(collection, slug)

  return (
    <div className="public-page">
      <PageMeta title={title} description={`${title} da Barbearia Kratos em Canoas.`} />
      {state.status === 'loading' && (
        <Card aria-busy="true" aria-label="Carregando conteúdo">
          <CardContent>
            <div className="stack">
              <Skeleton width="45%" height="2rem" />
              <Skeleton width="80%" />
              <Skeleton width="100%" height="5rem" />
            </div>
          </CardContent>
        </Card>
      )}

      {state.status === 'error' && (
        <Alert variant="error" title="Não foi possível carregar este conteúdo">
          <div className="cluster">
            <span>Tente novamente em instantes.</span>
            <Button size="small" variant="secondary" onClick={retry}>
              Tentar novamente
            </Button>
          </div>
        </Alert>
      )}

      {state.status === 'not-found' && (
        <EmptyState
          title="Conteúdo não encontrado"
          description="Este item não está disponível no catálogo atual."
          action={
            <Link className="button button--secondary" to={listPath}>
              Voltar para {title.toLowerCase()}
            </Link>
          }
        />
      )}

      {state.status === 'ready' && (
        <article className="record-detail">
          <p className="eyebrow">Barbearia Kratos</p>
          <h1>{state.item.title}</h1>
          <p className="page-intro__description">{state.item.summary}</p>
          {state.item.imageUrl && (
            <img
              className="record-detail__image"
              src={state.item.imageUrl}
              alt={state.item.title}
            />
          )}
          <p>{state.item.description}</p>
          <Link className="text-link" to={listPath}>
            ← Voltar
          </Link>
        </article>
      )}
    </div>
  )
}
