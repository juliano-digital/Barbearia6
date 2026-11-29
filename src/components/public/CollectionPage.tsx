import { Link } from 'react-router-dom'
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
} from '@/components/ui'
import { usePublicCollection } from '@/features/content/hooks/usePublicCollection'
import type { PublicCollection, PublicListing } from '@/data/publicContent'
import { PageMeta } from '@/components/public/PageMeta'
import type { ReactNode } from 'react'

interface CollectionPageProps {
  collection: PublicCollection
  title: string
  description: string
  emptyTitle: string
  emptyDescription: string
  emptyDetails?: string[]
  emptyVisual?: ReactNode
  basePath: string
}

export function CollectionPage({
  collection,
  title,
  description,
  emptyTitle,
  emptyDescription,
  emptyDetails,
  emptyVisual,
  basePath,
}: CollectionPageProps) {
  const { state, retry } = usePublicCollection(collection)

  return (
    <div className="public-page">
      <PageMeta title={title} description={description} />
      <header className="page-intro">
        <p className="eyebrow">Barbearia Kratos · Canoas</p>
        <h1>{title}</h1>
        <p className="page-intro__description">{description}</p>
      </header>

      {state.status === 'loading' && (
        <div className="collection-grid" aria-busy="true" aria-label={`Carregando ${title}`}>
          {[0, 1, 2].map((item) => (
            <Card key={item}>
              <CardHeader>
                <Skeleton width="55%" height="1.5rem" />
                <Skeleton width="90%" />
              </CardHeader>
              <CardContent>
                <Skeleton width="100%" height="3rem" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {state.status === 'error' && (
        <Alert
          variant="error"
          title="Não foi possível carregar este conteúdo"
          className="collection-feedback"
        >
          <div className="cluster">
            <span>Tente novamente em instantes.</span>
            <Button size="small" variant="secondary" onClick={retry}>
              Tentar novamente
            </Button>
          </div>
        </Alert>
      )}

      {state.status === 'empty' && (
        <div className="collection-empty-layout">
          {emptyVisual}
          <EmptyState
            className="collection-empty"
            title={emptyTitle}
            description={emptyDescription}
            action={
              <Link className="button button--secondary" to="/contato">
                Fale com a barbearia
              </Link>
            }
          >
            {emptyDetails && (
              <ul className="empty-state__details">
                {emptyDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </EmptyState>
        </div>
      )}

      {state.status === 'ready' && (
        <div className="collection-grid">
          {state.items.map((item) => (
            <ListingCard key={item.slug} item={item} to={`${basePath}/${item.slug}`} />
          ))}
        </div>
      )}
    </div>
  )
}

interface ListingCardProps {
  item: PublicListing
  to: string
}

function ListingCard({ item, to }: ListingCardProps) {
  return (
    <Card className="listing-card">
      {item.imageUrl && (
        <img className="listing-card__image" src={item.imageUrl} alt={item.title} loading="lazy" />
      )}
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
        <p className="card__description">{item.summary}</p>
      </CardHeader>
      <CardContent>
        <Link className="text-link" to={to}>
          Conhecer <span aria-hidden="true">→</span>
        </Link>
      </CardContent>
    </Card>
  )
}
