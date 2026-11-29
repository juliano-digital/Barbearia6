import { Link } from 'react-router-dom'

const questions = [
  {
    question: 'Em quais dias a barbearia funciona?',
    answer:
      'O horário informado é de domingo a sexta-feira, das 9h às 18h. Aos sábados, não há atendimento.',
  },
  {
    question: 'Como consulto um horário?',
    answer:
      'Fale com a equipe por telefone ou WhatsApp. A solicitação não confirma uma reserva; aguarde a resposta da barbearia.',
  },
  {
    question: 'Quais serviços e preços estão disponíveis?',
    answer:
      'A lista e os valores ainda não foram fornecidos para publicação. Consulte a equipe para receber informações atualizadas.',
  },
  {
    question: 'A loja envia produtos?',
    answer:
      'Não há frete. A opção prevista é retirada na barbearia; confirme com a equipe se o produto está disponível antes de se deslocar.',
  },
]

export function FaqSection() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Informações úteis</p>
          <h2 id="faq-title">Perguntas frequentes</h2>
        </div>
        <Link className="text-link" to="/contato">
          Ainda tem dúvidas? Fale conosco <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
