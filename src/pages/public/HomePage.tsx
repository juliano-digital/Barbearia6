import { Link } from 'react-router-dom'
import { PageMeta } from '@/components/public/PageMeta'
import { WhatsAppLink } from '@/components/public/WhatsAppLink'
import { FaqSection } from '@/components/public/FaqSection'
import { demoPublicContent } from '@/data/publicContent'

const destinations = [
  {
    to: '/servicos',
    eyebrow: 'Cuidados',
    title: 'Serviços',
    description: 'Consulte os serviços disponíveis.',
    mark: '01',
  },
  {
    to: '/profissionais',
    eyebrow: 'Equipe',
    title: 'Profissionais',
    description: 'Conheça quem faz parte da barbearia.',
    mark: '02',
  },
  {
    to: '/loja',
    eyebrow: 'Seleção',
    title: 'Loja',
    description: 'Veja os produtos cadastrados.',
    mark: '03',
  },
  {
    to: '/galerias',
    eyebrow: 'Inspiração',
    title: 'Galerias',
    description: 'Confira as imagens da Kratos.',
    mark: '04',
  },
]

export function HomePage() {
  const { site } = demoPublicContent

  return (
    <div className="home-page">
      <PageMeta title="Home" description={site.description} />

      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <p className="eyebrow">Barbearia · Canoas, RS</p>
          <h1 id="home-title">
            Seu estilo.
            <br />
            Seu tempo.
          </h1>
          <p className="home-hero__description">
            {site.tagline} Conheça a barbearia e fale diretamente com a equipe.
          </p>
          <div className="cluster">
            <Link className="button button--primary button--large" to="/servicos">
              Conhecer serviços
            </Link>
            <Link className="button button--secondary button--large" to="/agendar">
              Solicitar horário
            </Link>
          </div>
          <p className="home-hero__note">Horário solicitado precisa ser confirmado pela equipe.</p>
        </div>

        <div className="home-art" role="img" aria-label="Identidade visual da Barbearia Kratos">
          <div className="home-art__ring home-art__ring--outer" />
          <div className="home-art__ring home-art__ring--inner" />
          <span className="home-art__letter" aria-hidden="true">
            K
          </span>
          <div className="home-art__caption">
            <span>BARBEARIA</span>
            <strong>KRATOS</strong>
            <span>CANOAS · RS</span>
          </div>
          <span className="home-art__spark home-art__spark--one" />
          <span className="home-art__spark home-art__spark--two" />
        </div>
      </section>

      <section className="home-intro" aria-labelledby="intro-title">
        <div>
          <p className="eyebrow">A Barbearia Kratos</p>
          <h2 id="intro-title">Informação clara para cuidar do seu estilo.</h2>
        </div>
        <div className="home-intro__body">
          <p>
            A Kratos atende em Canoas, na Rua Farroupilha, 4545. Consulte a equipe sobre os serviços
            disponíveis, tire suas dúvidas e combine um horário após a confirmação.
          </p>
          <Link className="text-link" to="/sobre">
            Conheça a barbearia <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="home-facts" aria-label="Informações da barbearia">
        <div className="home-fact">
          <span className="home-fact__label">Onde estamos</span>
          <strong>{site.address}</strong>
          <Link className="text-link" to="/contato">
            Ver contato <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-fact">
          <span className="home-fact__label">Horário</span>
          <strong>{site.openingHours}</strong>
          <Link className="text-link" to="/agendar">
            Consultar horário <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="home-fact">
          <span className="home-fact__label">Fale com a equipe</span>
          <strong>{site.phone}</strong>
          <WhatsAppLink className="text-link" children="WhatsApp" />
        </div>
      </section>

      <section className="home-preview" aria-labelledby="offerings-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore antes de escolher</p>
            <h2 id="offerings-title">Conteúdo oficial, sem suposições.</h2>
          </div>
          <p className="home-preview__note">
            Serviços, profissionais, produtos e imagens serão publicados após cadastro e aprovação
            da barbearia.
          </p>
        </div>
        <div className="home-preview__grid">
          <article className="preview-card">
            <span className="preview-card__index">01 / SERVIÇOS</span>
            <h3>Consulte as opções</h3>
            <p>
              Nomes, preços e duração ainda não foram informados. A equipe pode compartilhar os
              detalhes atuais.
            </p>
            <Link className="text-link" to="/servicos">
              Ver serviços <span aria-hidden="true">→</span>
            </Link>
          </article>
          <article className="preview-card">
            <span className="preview-card__index">02 / EQUIPE</span>
            <h3>Conheça os profissionais</h3>
            <p>
              Os perfis serão exibidos quando houver nomes, especialidades e fotografias aprovados.
            </p>
            <Link className="text-link" to="/profissionais">
              Ver equipe <span aria-hidden="true">→</span>
            </Link>
          </article>
          <article className="preview-card">
            <span className="preview-card__index">03 / LOJA</span>
            <h3>Catálogo em preparação</h3>
            <p>
              Nenhum produto ou preço foi cadastrado. A loja não aceita pedidos nem pagamentos
              online nesta versão.
            </p>
            <Link className="text-link" to="/loja">
              Abrir loja <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="home-discover" aria-labelledby="discover-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore a Kratos</p>
            <h2 id="discover-title">Encontre o que procura.</h2>
          </div>
          <Link className="text-link" to="/sobre">
            Sobre a barbearia <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="destination-grid">
          {destinations.map((destination) => (
            <Link className="destination-card" key={destination.to} to={destination.to}>
              <span className="destination-card__number">{destination.mark}</span>
              <span className="eyebrow">{destination.eyebrow}</span>
              <h3>{destination.title}</h3>
              <p>{destination.description}</p>
              <span className="destination-card__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="testimonial-notice" aria-labelledby="reviews-title">
        <p className="eyebrow">Avaliações</p>
        <h2 id="reviews-title">Sua experiência merece ser contada.</h2>
        <p>
          Ainda não recebemos avaliações para publicar. Nenhum depoimento demonstrativo é
          apresentado como se fosse de um cliente real.
        </p>
      </section>

      <FaqSection />

      <section className="home-contact">
        <div>
          <p className="eyebrow">Estamos por aqui</p>
          <h2>Fale com a barbearia.</h2>
          <p>Consulte disponibilidade e informações diretamente com a equipe.</p>
        </div>
        <div className="cluster">
          <WhatsAppLink className="button button--primary" children="Chamar no WhatsApp" />
          <Link className="button button--secondary" to="/contato">
            Ver contato
          </Link>
        </div>
      </section>
    </div>
  )
}
