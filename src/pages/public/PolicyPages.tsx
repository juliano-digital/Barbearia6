import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui'
import { PageMeta } from '@/components/public/PageMeta'
import { demoPublicContent } from '@/data/publicContent'

export type PolicyKind = 'privacy' | 'terms' | 'cancellation' | 'delivery'

interface PolicySection {
  title: string
  status: 'confirmado' | 'aguardando validação'
  body: string
}

interface PolicyContent {
  title: string
  description: string
  introduction: string
  sections: PolicySection[]
}

const policies: Record<PolicyKind, PolicyContent> = {
  privacy: {
    title: 'Privacidade',
    description: 'Informações provisórias de privacidade da Barbearia Kratos.',
    introduction:
      'Este aviso é provisório e precisa ser revisado antes de o site passar a coletar ou armazenar dados pessoais.',
    sections: [
      {
        title: 'Dados enviados pelo site',
        status: 'confirmado',
        body: 'No momento, não há formulários do site que enviem dados para a barbearia. O sistema não está conectado ao backend.',
      },
      {
        title: 'Contato por WhatsApp ou telefone',
        status: 'confirmado',
        body: `Ao escolher um link de contato, você abre o telefone ou o WhatsApp fora deste site. A política e o tratamento dessas informações passam a depender do serviço escolhido.`,
      },
      {
        title: 'Retenção, direitos e contato sobre privacidade',
        status: 'aguardando validação',
        body: 'Os responsáveis, prazos de retenção e canal para solicitações de privacidade precisam ser definidos pela barbearia antes da publicação final.',
      },
    ],
  },
  terms: {
    title: 'Termos de uso',
    description: 'Termos de uso provisórios do site da Barbearia Kratos.',
    introduction:
      'Esta estrutura informativa não é um documento jurídico revisado. Os termos finais precisam ser validados antes da ativação de funcionalidades comerciais.',
    sections: [
      {
        title: 'Informações do site',
        status: 'confirmado',
        body: 'Endereço, telefone e horário exibidos foram fornecidos para este projeto. Consulte a barbearia se precisar confirmar informações antes de se deslocar.',
      },
      {
        title: 'Agendamentos e pedidos online',
        status: 'confirmado',
        body: 'A página de agendamento apenas orienta o contato com a equipe. Não há reserva, pedido, checkout ou pagamento online ativo nesta versão.',
      },
      {
        title: 'Responsabilidades e condições de uso',
        status: 'aguardando validação',
        body: 'As condições de uso, disponibilidade, atendimento e responsabilidades precisam ser aprovadas pela barbearia e revisadas antes de constituírem termos oficiais.',
      },
    ],
  },
  cancellation: {
    title: 'Cancelamento e remarcação',
    description: 'Estado atual das informações sobre cancelamento e remarcação.',
    introduction:
      'A política comercial de cancelamento e remarcação ainda não foi fornecida. Não há regras de prazo, cobrança ou penalidade publicadas neste site.',
    sections: [
      {
        title: 'Como tratar um horário combinado',
        status: 'aguardando validação',
        body: 'Se precisar alterar um horário combinado diretamente com a equipe, entre em contato pelo telefone ou WhatsApp e confirme a alteração com a barbearia.',
      },
      {
        title: 'Política oficial',
        status: 'aguardando validação',
        body: 'Prazos, eventuais sinais e procedimentos para faltas ou atrasos precisam ser definidos pela barbearia. Nenhuma condição foi presumida.',
      },
    ],
  },
  delivery: {
    title: 'Retirada, entrega e devoluções',
    description: 'Informações disponíveis sobre retirada e entrega na loja da Barbearia Kratos.',
    introduction:
      'A loja virtual ainda não possui catálogo nem checkout. Esta página distingue a condição confirmada das regras que ainda precisam de aprovação.',
    sections: [
      {
        title: 'Frete e retirada',
        status: 'confirmado',
        body: 'Não há frete. A opção prevista é retirada na Barbearia Kratos, em Rua Farroupilha, 4545, Canoas - RS. Confirme a disponibilidade do produto antes de se deslocar.',
      },
      {
        title: 'Disponibilidade e pagamento',
        status: 'confirmado',
        body: 'O catálogo, o estoque e o pagamento online ainda não estão ativos. Não é possível concluir uma compra por este site.',
      },
      {
        title: 'Trocas, devoluções e prazos',
        status: 'aguardando validação',
        body: 'Procedimentos, prazos e condições para trocas ou devoluções ainda precisam ser definidos e validados pela barbearia. Este texto não substitui uma política oficial.',
      },
    ],
  },
}

export function PolicyPage({ kind }: { kind: PolicyKind }) {
  const content = policies[kind]

  return (
    <article className="public-page">
      <PageMeta title={content.title} description={content.description} />
      <header className="page-intro">
        <p className="eyebrow">Informações institucionais</p>
        <h1>{content.title}</h1>
        <p className="page-intro__description">{content.introduction}</p>
      </header>

      <div className="policy-list">
        {content.sections.map((section) => (
          <section className="policy-section" key={section.title}>
            <div className="policy-section__heading">
              <h2>{section.title}</h2>
              <Badge variant={section.status === 'confirmado' ? 'success' : 'warning'}>
                {section.status}
              </Badge>
            </div>
            <p>{section.body}</p>
          </section>
        ))}
      </div>

      <section className="policy-contact">
        <p>Precisa confirmar uma informação?</p>
        <Link className="button button--secondary" to="/contato">
          Fale com a barbearia
        </Link>
        <span className="muted">{demoPublicContent.site.phone}</span>
      </section>
    </article>
  )
}
