import { Link, useParams } from 'react-router-dom'
import { Alert, EmptyState } from '@/components/ui'
import { PageMeta } from '@/components/public/PageMeta'

export function CartPage() {
  return (
    <div className="public-page">
      <PageMeta
        title="Carrinho"
        description="Estado atual do carrinho da loja da Barbearia Kratos."
      />
      <header className="page-intro">
        <p className="eyebrow">Loja Kratos</p>
        <h1>Seu carrinho</h1>
        <p className="page-intro__description">
          O carrinho e a finalização de pedidos ainda não estão conectados.
        </p>
      </header>
      <EmptyState
        title="O carrinho está vazio"
        description="Nenhum produto pode ser adicionado nesta versão. O catálogo e as compras online ainda estão em preparação."
        action={
          <Link className="button button--primary" to="/loja">
            Voltar à loja
          </Link>
        }
      />
      <Alert variant="info" title="Sem frete">
        A opção prevista para a loja é retirada na barbearia. Não há envio ou pagamento online
        ativo.
      </Alert>
    </div>
  )
}

export function CheckoutPage() {
  return (
    <div className="public-page">
      <PageMeta
        title="Finalizar pedido"
        description="Informações sobre a disponibilidade do checkout da Barbearia Kratos."
      />
      <header className="page-intro">
        <p className="eyebrow">Loja Kratos</p>
        <h1>Finalização de pedidos indisponível</h1>
        <p className="page-intro__description">
          O checkout só será ativado quando catálogo, estoque, retirada e pagamento estiverem
          configurados e validados.
        </p>
      </header>
      <Alert variant="warning" title="Não informe dados de pagamento">
        Este site não recebe pedidos nem pagamentos. Não há transação em andamento.
      </Alert>
      <Link className="button button--secondary" to="/loja">
        Voltar ao catálogo
      </Link>
    </div>
  )
}

export function OrderStatusPage() {
  const { id } = useParams()

  return (
    <div className="public-page">
      <PageMeta
        title="Acompanhamento de pedido"
        description="Disponibilidade do acompanhamento de pedidos da Barbearia Kratos."
      />
      <header className="page-intro">
        <p className="eyebrow">Loja Kratos</p>
        <h1>Acompanhamento de pedido</h1>
        <p className="page-intro__description">
          {id
            ? `O código ${id} não pode ser consultado: o sistema de pedidos ainda não está conectado.`
            : 'O sistema de pedidos ainda não está conectado.'}
        </p>
      </header>
      <Alert variant="info" title="Nenhum status foi confirmado">
        Esta página não verifica pedidos ou pagamentos e não deve ser interpretada como confirmação
        de compra.
      </Alert>
      <Link className="button button--secondary" to="/contato">
        Fale com a barbearia
      </Link>
    </div>
  )
}
