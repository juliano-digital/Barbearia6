import { useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  Dropdown,
  EmptyState,
  InputField,
  SelectField,
  Skeleton,
  Spinner,
  TextareaField,
  Toast,
} from '@/components/ui'

const palette = [
  ['Petróleo', '#10211e'],
  ['Verde escuro', '#1d3833'],
  ['Verde', '#248b45'],
  ['Verde vivo', '#2ba84a'],
  ['Fundo', '#f7f9f6'],
]

export function DesignSystemPreviewPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [showToast, setShowToast] = useState(true)

  return (
    <div className="stack" style={{ gap: '2rem' }}>
      <header className="stack" style={{ gap: '0.5rem' }}>
        <p className="eyebrow">Biblioteca visual · Prévia de desenvolvimento</p>
        <h1>Design System Kratos</h1>
        <p className="muted">
          Componentes reutilizáveis, estados e tokens visuais. Esta rota existe somente no ambiente
          de desenvolvimento.
        </p>
      </header>

      <section className="stack">
        <h2>Cores e tipografia</h2>
        <div className="cluster">
          {palette.map(([label, color]) => (
            <div className="stack" key={label} style={{ gap: '0.4rem' }}>
              <span
                aria-label={`${label}: ${color}`}
                style={{
                  width: '5.5rem',
                  height: '3rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '0.75rem',
                  backgroundColor: color,
                }}
              />
              <span className="muted" style={{ fontSize: '0.75rem' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
        <div className="stack">
          <h1>Título de destaque</h1>
          <h2>Título de seção</h2>
          <p>Texto corrido para leitura confortável e hierarquia clara.</p>
          <p className="muted">Texto secundário e informativo.</p>
        </div>
      </section>

      <section className="stack">
        <h2>Botões e estados</h2>
        <div className="cluster">
          <Button>Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="dark">Escuro</Button>
          <Button variant="danger">Destrutivo</Button>
          <Button variant="ghost">Neutro</Button>
          <Button size="small">Compacto</Button>
          <Button size="large">Amplo</Button>
          <Button loading>Carregando</Button>
          <Button disabled>Desabilitado</Button>
        </div>
        <div className="cluster">
          <Badge variant="neutral">Padrão</Badge>
          <Badge variant="brand">Kratos</Badge>
          <Badge variant="success">Concluído</Badge>
          <Badge variant="warning">Pendente</Badge>
          <Badge variant="danger">Cancelado</Badge>
          <Dropdown
            label="Ações"
            options={[
              { label: 'Editar item', onSelect: () => undefined },
              { label: 'Ação indisponível', onSelect: () => undefined, disabled: true },
            ]}
          />
        </div>
      </section>

      <section className="stack">
        <h2>Campos de formulário</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))',
            gap: '1rem',
          }}
        >
          <InputField
            id="preview-name"
            label="Campo padrão"
            placeholder="Digite um valor"
            hint="Texto de apoio abaixo do campo."
          />
          <InputField
            id="preview-error"
            label="Campo com erro"
            placeholder="Digite um valor"
            error="Verifique este campo."
          />
          <SelectField id="preview-select" label="Seleção">
            <option value="">Escolha uma opção</option>
            <option value="one">Opção um</option>
          </SelectField>
          <TextareaField id="preview-textarea" label="Área de texto" rows={3} />
        </div>
      </section>

      <section className="stack">
        <h2>Cartões e feedback</h2>
        <Card>
          <CardHeader>
            <CardTitle>Cartão de conteúdo</CardTitle>
            <CardDescription>Superfície para agrupar informações relacionadas.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="muted">Conteúdo com borda discreta e sombra suave.</p>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" size="small">
              Ação secundária
            </Button>
            <Button size="small">Continuar</Button>
          </CardFooter>
        </Card>
        <Alert title="Informação" variant="info">
          Mensagem de orientação com leitura acessível.
        </Alert>
        <Alert title="Pronto" variant="success">
          Estado positivo para confirmação.
        </Alert>
        <Alert title="Atenção" variant="warning">
          Estado de atenção antes de uma ação.
        </Alert>
        <Alert title="Não foi possível concluir" variant="error">
          Mensagem de erro anunciada imediatamente às tecnologias assistivas.
        </Alert>
        <div className="cluster">
          <Spinner label="Carregando dados" />
          <Skeleton width="12rem" />
          <Skeleton width="5rem" height="2rem" />
        </div>
        <EmptyState
          title="Nenhum resultado"
          description="O estado vazio orienta a pessoa sem apresentar conteúdo comercial inventado."
          icon="—"
          action={
            <Button variant="secondary" size="small">
              Tentar novamente
            </Button>
          }
        />
      </section>

      <section className="stack">
        <h2>Diálogo e notificação</h2>
        <div className="cluster">
          <Button onClick={() => setDialogOpen(true)}>Abrir diálogo</Button>
        </div>
        <Dialog
          open={dialogOpen}
          title="Diálogo acessível"
          description="Fecha com Escape, pelo botão ou ao selecionar a área externa."
          onOpenChange={setDialogOpen}
        >
          <p className="muted">Estrutura pronta para confirmação ou conteúdo contextual.</p>
          <div className="cluster" style={{ justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>
              Fechar
            </Button>
            <Button onClick={() => setDialogOpen(false)}>Confirmar</Button>
          </div>
        </Dialog>
      </section>

      {showToast && (
        <Toast title="Notificação" variant="success" onDismiss={() => setShowToast(false)}>
          Notificação temporária com ação para dispensar.
        </Toast>
      )}
    </div>
  )
}
