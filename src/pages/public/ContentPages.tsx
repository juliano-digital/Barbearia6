import { useParams } from 'react-router-dom'
import { CollectionPage } from '@/components/public/CollectionPage'
import { RecordPage } from '@/components/public/RecordPage'

export function ServicesPage() {
  return (
    <CollectionPage
      collection="services"
      title="Serviços"
      description="Consulte opções, detalhes e valores antes de escolher o seu atendimento."
      emptyTitle="Serviços oficiais ainda não cadastrados"
      emptyDescription="Para não exibir preços, duração ou opções incorretas, a lista ficará vazia até a barbearia fornecer o catálogo."
      emptyDetails={[
        'Nomes, descrições, duração e preços serão publicados após confirmação.',
        'A equipe pode informar as opções atuais por telefone ou WhatsApp.',
      ]}
      basePath="/servicos"
    />
  )
}

export function ServiceDetailPage() {
  const { slug = '' } = useParams()
  return <RecordPage collection="services" slug={slug} title="Serviço" listPath="/servicos" />
}

export function ProfessionalsPage() {
  return (
    <CollectionPage
      collection="professionals"
      title="Profissionais"
      description="Conheça as pessoas que atendem na Barbearia Kratos."
      emptyTitle="Perfis da equipe ainda não cadastrados"
      emptyDescription="Não foram fornecidos nomes, especialidades, experiência ou fotografias oficiais."
      emptyDetails={[
        'Nenhuma pessoa ou qualificação foi inventada para preencher esta página.',
        'Os perfis poderão ser adicionados quando a equipe fornecer e aprovar as informações.',
      ]}
      emptyVisual={
        <div className="portrait-placeholder">
          <svg aria-hidden="true" viewBox="0 0 64 64" width="48" height="48">
            <circle cx="32" cy="21" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 56c1-12 8-18 20-18s19 6 20 18"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
          <span>Espaço para retratos oficiais</span>
        </div>
      }
      basePath="/profissionais"
    />
  )
}

export function StorePage() {
  return (
    <CollectionPage
      collection="products"
      title="Loja"
      description="Consulte o catálogo da barbearia e obtenha informações atualizadas sobre disponibilidade."
      emptyTitle="Nenhum produto cadastrado"
      emptyDescription="Não foram fornecidos produtos, características ou preços para publicação."
      emptyDetails={[
        'A loja não oferece frete; a retirada local é a opção prevista.',
        'Compra e checkout online não estão disponíveis nesta versão.',
        'Consulte a equipe antes de se deslocar para confirmar a disponibilidade.',
      ]}
      basePath="/loja"
    />
  )
}

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  return <RecordPage collection="products" slug={slug} title="Produto" listPath="/loja" />
}

export function GalleriesPage() {
  return (
    <CollectionPage
      collection="galleries"
      title="Galerias"
      description="Veja o ambiente e os trabalhos da Barbearia Kratos em imagens oficiais."
      emptyTitle="Imagens ainda não publicadas"
      emptyDescription="Ainda não recebemos fotografias autorizadas do espaço, dos trabalhos ou da equipe."
      emptyDetails={[
        'Nenhuma fotografia aleatória ou de outra barbearia será usada.',
        'As imagens e suas legendas poderão ser adicionadas pelo painel quando disponíveis.',
      ]}
      emptyVisual={
        <div className="gallery-placeholder" aria-hidden="true">
          <span />
          <span />
          <span />
          <span>Galeria oficial</span>
        </div>
      }
      basePath="/galerias"
    />
  )
}

export function GalleryDetailPage() {
  const { slug = '' } = useParams()
  return <RecordPage collection="galleries" slug={slug} title="Galeria" listPath="/galerias" />
}
