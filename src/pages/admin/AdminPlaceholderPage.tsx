import { Link } from 'react-router-dom'
import { Alert, Card, CardContent, CardHeader, CardTitle } from '@/components/ui'

interface AdminModuleContent {
  description: string
  details: string[]
}

const moduleContent: Record<string, AdminModuleContent> = {
  'Acesso administrativo': {
    description: 'A área administrativa ainda não possui autenticação configurada.',
    details: [
      'Não insira senhas ou informações de acesso nesta tela.',
      'A configuração de usuários e permissões depende da ativação do Supabase Auth.',
    ],
  },
  'Painel administrativo': {
    description: 'Este painel reunirá atalhos e informações operacionais da barbearia.',
    details: [
      'Agendamentos, catálogo e pedidos ainda não estão conectados ao banco de dados.',
      'Nenhum indicador operacional é exibido enquanto não houver dados persistidos.',
    ],
  },
  Agendamentos: {
    description: 'A agenda permitirá consultar solicitações e disponibilidade da equipe.',
    details: [
      'Ainda não há calendário ou registros de agendamentos conectados.',
      'Horários, duração dos serviços, cancelamentos e confirmação precisam ser configurados.',
    ],
  },
  Serviços: {
    description: 'Cadastre e mantenha as informações que aparecem no catálogo público.',
    details: [
      'Dados a fornecer: nome, descrição e preço de cada serviço.',
      'Informe duração e profissionais responsáveis apenas quando confirmados.',
    ],
  },
  Profissionais: {
    description: 'Esta área será usada para apresentar a equipe no site público.',
    details: [
      'Dados a fornecer: nome, apresentação, especialidades e serviços realizados.',
      'Fotografias e experiência só serão publicadas após envio e autorização.',
    ],
  },
  Produtos: {
    description: 'Gerencie o catálogo, imagens, preços e disponibilidade de produtos.',
    details: [
      'Nenhum produto ou preço real foi fornecido até o momento.',
      'A loja online não aceita compras nem pagamentos nesta versão.',
    ],
  },
  Categorias: {
    description: 'Organize produtos em categorias para facilitar a navegação da loja.',
    details: [
      'As categorias oficiais ainda precisam ser definidas.',
      'Não há catálogo conectado ou alterações persistidas nesta área.',
    ],
  },
  Pedidos: {
    description: 'A área de pedidos será habilitada quando o fluxo de compra estiver disponível.',
    details: [
      'Não existem pedidos consultáveis neste protótipo.',
      'A retirada local está prevista; estoque, estados de pedido e regras pós-venda precisam ser configurados.',
    ],
  },
  Conteúdo: {
    description: 'Gerencie textos institucionais e conteúdo das páginas públicas.',
    details: [
      'A estrutura futura contemplará páginas, títulos, descrições e publicação.',
      'História, imagens e textos oficiais ainda precisam ser fornecidos e aprovados.',
    ],
  },
  Configurações: {
    description: 'Reúna informações públicas e preferências operacionais da barbearia.',
    details: [
      'Endereço, telefone e funcionamento já foram informados para o site.',
      'O link oficial do Instagram e outras regras operacionais ainda estão pendentes.',
    ],
  },
  Usuários: {
    description: 'Gerencie contas e permissões das pessoas autorizadas a usar o painel.',
    details: [
      'Papéis, permissões e autenticação ainda não foram ativados.',
      'Nenhuma conta ou alteração é criada nesta tela.',
    ],
  },
}

interface AdminPlaceholderPageProps {
  title: string
}

export function AdminPlaceholderPage({ title }: AdminPlaceholderPageProps) {
  const content = moduleContent[title] ?? {
    description: 'Este módulo administrativo ainda está sendo preparado.',
    details: ['Nenhuma operação ou alteração de dados está disponível nesta tela.'],
  }

  return (
    <section className="admin-placeholder" aria-labelledby="admin-page-title">
      <header className="page-intro">
        <p className="eyebrow">Administração · Barbearia Kratos</p>
        <h1 id="admin-page-title">{title}</h1>
        <p className="page-intro__description">{content.description}</p>
      </header>

      <Alert variant="warning" title="Módulo ainda não conectado">
        Esta tela é informativa. Ela não salva, publica ou modifica dados.
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Preparação deste módulo</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="admin-guidance">
            {content.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Link className="text-link" to="/">
        Voltar ao site público <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}
