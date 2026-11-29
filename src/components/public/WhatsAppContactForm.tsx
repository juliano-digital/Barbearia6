import { useState, type FormEvent } from 'react'
import { demoPublicContent } from '@/data/publicContent'

export function WhatsAppContactForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [contactUrl, setContactUrl] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = `Olá, meu nome é ${name.trim()}.\n\n${message.trim()}`
    setContactUrl(
      `https://wa.me/${demoPublicContent.site.phoneDigits}?text=${encodeURIComponent(text)}`,
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="field" htmlFor="contact-name">
        <span>Seu nome</span>
        <input
          autoComplete="name"
          className="field__control"
          id="contact-name"
          maxLength={80}
          name="name"
          onChange={(event) => {
            setName(event.target.value)
            setContactUrl(null)
          }}
          required
          value={name}
        />
      </label>
      <label className="field" htmlFor="contact-message">
        <span>Como podemos ajudar?</span>
        <textarea
          className="field__control"
          id="contact-message"
          maxLength={500}
          name="message"
          onChange={(event) => {
            setMessage(event.target.value)
            setContactUrl(null)
          }}
          required
          rows={4}
          value={message}
        />
        <span className="field__hint">Não inclua dados de pagamento ou informações sensíveis.</span>
      </label>
      <button className="button button--primary" type="submit">
        Preparar mensagem
      </button>
      {contactUrl && (
        <div className="contact-form__next-step" role="status">
          <p>
            A mensagem ainda não foi enviada. Revise o texto e escolha abrir o WhatsApp para decidir
            se deseja enviá-la.
          </p>
          <a
            className="button button--secondary"
            href={contactUrl}
            target="_blank"
            rel="noreferrer"
          >
            Continuar no WhatsApp
          </a>
        </div>
      )}
    </form>
  )
}
