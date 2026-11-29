import { Link } from 'react-router-dom'
import { Alert, Badge } from '@/components/ui'
import { PageMeta } from '@/components/public/PageMeta'
import { demoPublicContent } from '@/data/publicContent'

const proposedValues = [
  {
    title: 'Respeito às escolhas',
    description: 'Ouvir o que cada cliente procura antes de orientar um serviço.',
  },
  {
    title: 'Informação transparente',
    description: 'Apresentar valores, disponibilidade e condições somente depois de confirmados.',
  },
  {
    title: 'Cuidado nos detalhes',
    description: 'Manter uma experiência atenciosa em cada contato com a barbearia.',
  },
]

export function AboutPage() {
  return (
    <article className="public-page">
      <PageMeta
        title="Sobre nós"
        description="Conheça a Barbearia Kratos em Canoas e sua proposta institucional."
      />
      <header className="page-intro">
        <p className="eyebrow">Sobre a barbearia</p>
        <h1>Estilo com a sua identidade.</h1>
        <p className="page-intro__description">
          A Barbearia Kratos está em Canoas, na Rua Farroupilha, 4545. Esta página reúne uma
          proposta institucional inicial e será atualizada com a história e as informações aprovadas
          pela equipe.
        </p>
      </header>

      <Alert variant="info" title="Texto institucional provisório">
        O ano de abertura, a história da barbearia e a apresentação oficial da equipe ainda não
        foram informados. Nenhuma data ou trajetória foi criada para preencher esses espaços.
      </Alert>

      <section className="about-story" aria-labelledby="story-title">
        <div className="about-story__mark" aria-hidden="true">
          K
        </div>
        <div className="stack">
          <Badge variant="brand">Apresentação inicial</Badge>
          <h2 id="story-title">Um atendimento que começa com uma conversa.</h2>
          <p>
            A proposta da Kratos é ajudar cada pessoa a encontrar informações e opções adequadas ao
            que procura. Antes de escolher um serviço, fale com a equipe para consultar detalhes,
            valores e disponibilidade atualizados.
          </p>
          <Link className="text-link" to="/contato">
            Conheça os canais de atendimento <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="about-values" aria-labelledby="values-title">
        <header className="section-heading">
          <div>
            <p className="eyebrow">Proposta para validação</p>
            <h2 id="values-title">Princípios de atendimento</h2>
          </div>
          <p className="home-preview__note">
            Missão e valores abaixo são sugestões de redação, não uma declaração oficial.
          </p>
        </header>

        <article className="mission-card">
          <span className="eyebrow">Missão · proposta</span>
          <h3>
            Oferecer um espaço de cuidado pessoal com comunicação clara e atenção às escolhas de
            cada cliente.
          </h3>
        </article>

        <div className="home-preview__grid">
          {proposedValues.map((value) => (
            <article className="preview-card" key={value.title}>
              <span className="preview-card__index">VALOR · PROPOSTA</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-quality">
        <div>
          <p className="eyebrow">Compromisso</p>
          <h2>Qualidade também é dizer o que ainda falta.</h2>
        </div>
        <p>
          Até que os dados oficiais sejam cadastrados, serviços, preços, durações, profissionais e
          avaliações não serão apresentados como se já estivessem confirmados. Consulte a equipe
          para obter informações atuais.
        </p>
      </section>

      <section className="home-contact">
        <div>
          <p className="eyebrow">Visite ou converse</p>
          <h2>{demoPublicContent.site.address}</h2>
          <p>{demoPublicContent.site.openingHours}</p>
        </div>
        <div className="cluster">
          <Link className="button button--primary" to="/contato">
            Fale com a Kratos
          </Link>
          <Link className="button button--secondary" to="/agendar">
            Solicitar horário
          </Link>
        </div>
      </section>
    </article>
  )
}
