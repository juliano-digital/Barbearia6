import { Link } from 'react-router-dom'
import { Alert, Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { PageMeta } from '@/components/public/PageMeta'
import { WhatsAppContactForm } from '@/components/public/WhatsAppContactForm'
import { WhatsAppLink } from '@/components/public/WhatsAppLink'
import { demoPublicContent } from '@/data/publicContent'

export function ContactPage() {
  const { site } = demoPublicContent
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`

  return (
    <div className="public-page">
      <PageMeta
        title="Contato"
        description="Endereço, telefone e horário de atendimento da Barbearia Kratos em Canoas."
      />
      <header className="page-intro">
        <p className="eyebrow">Estamos em Canoas</p>
        <h1>Fale com a Kratos.</h1>
        <p className="page-intro__description">
          Consulte serviços, valores e disponibilidade diretamente com a equipe.
        </p>
      </header>

      <Alert variant="info" title="Contato sem envio automático">
        A mensagem é preparada no seu navegador e só segue para o WhatsApp se você abrir o link e
        enviar por lá. O site não armazena o texto.
      </Alert>

      <div className="contact-grid">
        <Card>
          <CardHeader>
            <p className="eyebrow">Endereço</p>
            <CardTitle>Visite a barbearia</CardTitle>
          </CardHeader>
          <CardContent className="stack">
            <p>{site.address}</p>
            <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">
              Abrir localização no mapa <span aria-hidden="true">↗</span>
            </a>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className="eyebrow">Telefone e WhatsApp</p>
            <CardTitle>Converse com a equipe</CardTitle>
          </CardHeader>
          <CardContent className="stack">
            <a className="text-link" href={`tel:+${site.phoneDigits}`}>
              {site.phone}
            </a>
            <WhatsAppLink className="button button--primary" children="Chamar no WhatsApp" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <p className="eyebrow">Funcionamento</p>
            <CardTitle>Horários</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{site.openingHours}</p>
            <p className="muted" style={{ marginTop: '0.5rem' }}>
              Sábado: fechado.
            </p>
          </CardContent>
        </Card>
      </div>

      <section className="contact-form-section" aria-labelledby="contact-form-title">
        <div>
          <p className="eyebrow">Mensagem</p>
          <h2 id="contact-form-title">Prefere escrever?</h2>
          <p className="muted">
            Prepare uma mensagem para continuar a conversa no WhatsApp. Ela não é enviada até você
            escolher abrir e enviar no aplicativo.
          </p>
        </div>
        <WhatsAppContactForm />
      </section>

      <section className="contact-social" aria-labelledby="social-title">
        <div>
          <p className="eyebrow">Redes sociais</p>
          <h2 id="social-title">Perfis oficiais</h2>
        </div>
        <p>
          O endereço do perfil do Instagram ainda não foi fornecido. O link será publicado depois de
          confirmado para evitar direcionar você a uma conta incorreta.
        </p>
      </section>

      <div className="contact-next-step">
        <p>Quer consultar um horário?</p>
        <Link className="button button--primary" to="/agendar">
          Ver como solicitar
        </Link>
      </div>
    </div>
  )
}

export function BookingPage() {
  const { site } = demoPublicContent

  return (
    <div className="public-page">
      <PageMeta
        title="Solicitar horário"
        description="Saiba como consultar um horário na Barbearia Kratos em Canoas."
      />
      <header className="page-intro">
        <p className="eyebrow">Atendimento em Canoas</p>
        <h1>Consulte um horário com a equipe.</h1>
        <p className="page-intro__description">
          A agenda online ainda não está conectada. Entre em contato para consultar a
          disponibilidade; uma conversa ou mensagem não reserva um horário por si só.
        </p>
      </header>

      <section className="booking-layout" aria-labelledby="booking-steps-title">
        <div className="booking-panel">
          <p className="eyebrow">Como solicitar</p>
          <h2 id="booking-steps-title">Três passos simples</h2>
          <ol className="booking-steps">
            <li>
              <span>01</span>
              <div>
                <h3>Fale com a barbearia</h3>
                <p>Use o WhatsApp ou telefone informado nesta página.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Consulte a disponibilidade</h3>
                <p>Informe à equipe o dia e o horário que você prefere.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Aguarde a confirmação</h3>
                <p>Considere o horário combinado somente após a resposta da equipe.</p>
              </div>
            </li>
          </ol>
          <div className="cluster">
            <WhatsAppLink className="button button--primary" children="Consultar no WhatsApp" />
            <a className="button button--secondary" href={`tel:+${site.phoneDigits}`}>
              Ligar {site.phone}
            </a>
          </div>
        </div>

        <aside className="booking-aside">
          <p className="eyebrow">Informações confirmadas</p>
          <h2>Horário de atendimento</h2>
          <p>{site.openingHours}</p>
          <p className="muted">Sábado: fechado.</p>
          <hr />
          <p className="booking-aside__label">Cancelamentos e remarcações</p>
          <p className="muted">
            A política ainda não foi definida. Combine alterações diretamente com a equipe.
          </p>
          <Link className="text-link" to="/contato">
            Ver endereço e telefone <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </section>

      <p className="contact-note">
        Esta página não coleta seus dados nem confirma agendamentos automaticamente. Ao abrir o
        WhatsApp, você passará a usar um serviço externo.
      </p>
    </div>
  )
}
