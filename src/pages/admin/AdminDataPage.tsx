import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Alert, Button, Dialog, InputField, SelectField, TextareaField } from '@/components/ui'
import { supabase } from '@/lib/supabase'

type Field = {
  name: string
  label: string
  type?: 'text' | 'number' | 'date' | 'datetime-local' | 'textarea' | 'select' | 'checkbox'
  required?: boolean
  options?: { value: string; label: string }[]
  min?: number
}

export type AdminDataConfig = {
  title: string
  description: string
  table: string
  orderField?: string
  searchFields: string[]
  filterField?: string
  filterOptions?: { value: string; label: string }[]
  fields: Field[]
  displayFields: { key: string; label: string }[]
}

type Row = Record<string, unknown> & { id: string }

export const moduleConfigs: Record<string, AdminDataConfig> = {
  agendamentos: {
    title: 'Agendamentos',
    description: 'Consulte e mantenha os agendamentos da barbearia.',
    table: 'appointments',
    searchFields: ['customer_name', 'customer_phone', 'status'],
    filterField: 'status',
    filterOptions: [
      { value: 'pending', label: 'Pendente' },
      { value: 'confirmed', label: 'Confirmado' },
      { value: 'completed', label: 'Concluído' },
      { value: 'cancelled', label: 'Cancelado' },
    ],
    fields: [
      { name: 'customer_name', label: 'Nome do cliente', required: true },
      { name: 'customer_phone', label: 'Telefone', required: true },
      { name: 'starts_at', label: 'Data e horário', type: 'datetime-local', required: true },
      { name: 'status', label: 'Status', type: 'select', required: true, options: [{ value: 'pending', label: 'Pendente' }, { value: 'confirmed', label: 'Confirmado' }, { value: 'completed', label: 'Concluído' }, { value: 'cancelled', label: 'Cancelado' }] },
      { name: 'notes', label: 'Observações', type: 'textarea' },
    ],
    displayFields: [{ key: 'customer_name', label: 'Cliente' }, { key: 'starts_at', label: 'Início' }, { key: 'status', label: 'Status' }, { key: 'customer_phone', label: 'Telefone' }],
  },
  servicos: {
    title: 'Serviços',
    description: 'Gerencie os serviços exibidos no site público.',
    table: 'services',
    searchFields: ['name', 'summary'],
    filterField: 'active',
    filterOptions: [{ value: 'true', label: 'Ativos' }, { value: 'false', label: 'Inativos' }],
    fields: [
      { name: 'name', label: 'Nome', required: true },
      { name: 'slug', label: 'Slug', required: true },
      { name: 'summary', label: 'Resumo', required: true },
      { name: 'description', label: 'Descrição', type: 'textarea', required: true },
      { name: 'price', label: 'Preço', type: 'number', required: true, min: 0 },
      { name: 'duration_minutes', label: 'Duração em minutos', type: 'number', min: 1 },
      { name: 'image_url', label: 'URL da imagem' },
      { name: 'active', label: 'Ativo', type: 'checkbox' },
    ],
    displayFields: [{ key: 'name', label: 'Nome' }, { key: 'price', label: 'Preço' }, { key: 'duration_minutes', label: 'Duração' }, { key: 'active', label: 'Situação' }],
  },
  profissionais: {
    title: 'Profissionais',
    description: 'Gerencie os profissionais da equipe.',
    table: 'professionals',
    searchFields: ['name', 'role', 'bio'],
    filterField: 'active',
    filterOptions: [{ value: 'true', label: 'Ativos' }, { value: 'false', label: 'Inativos' }],
    fields: [
      { name: 'name', label: 'Nome', required: true },
      { name: 'slug', label: 'Slug', required: true },
      { name: 'role', label: 'Cargo ou especialidade' },
      { name: 'bio', label: 'Apresentação', type: 'textarea' },
      { name: 'image_url', label: 'URL da imagem' },
      { name: 'active', label: 'Ativo', type: 'checkbox' },
    ],
    displayFields: [{ key: 'name', label: 'Nome' }, { key: 'role', label: 'Especialidade' }, { key: 'active', label: 'Situação' }],
  },
  produtos: {
    title: 'Produtos',
    description: 'Gerencie o catálogo de produtos.',
    table: 'products',
    searchFields: ['name', 'summary'],
    filterField: 'active',
    filterOptions: [{ value: 'true', label: 'Ativos' }, { value: 'false', label: 'Inativos' }],
    fields: [
      { name: 'name', label: 'Nome', required: true },
      { name: 'slug', label: 'Slug', required: true },
      { name: 'summary', label: 'Resumo', required: true },
      { name: 'description', label: 'Descrição', type: 'textarea' },
      { name: 'price', label: 'Preço', type: 'number', required: true, min: 0 },
      { name: 'image_url', label: 'URL da imagem' },
      { name: 'active', label: 'Ativo', type: 'checkbox' },
    ],
    displayFields: [{ key: 'name', label: 'Nome' }, { key: 'price', label: 'Preço' }, { key: 'active', label: 'Situação' }],
  },
  categorias: {
    title: 'Categorias',
    description: 'Organize os produtos em categorias.',
    table: 'categories',
    searchFields: ['name', 'slug'],
    fields: [{ name: 'name', label: 'Nome', required: true }, { name: 'slug', label: 'Slug', required: true }, { name: 'active', label: 'Ativa', type: 'checkbox' }],
    displayFields: [{ key: 'name', label: 'Categoria' }, { key: 'slug', label: 'Slug' }, { key: 'active', label: 'Situação' }],
  },
  estoque: {
    title: 'Estoque',
    description: 'Controle quantidades e limites mínimos.',
    table: 'stock_items',
    orderField: 'updated_at',
    searchFields: ['location'],
    fields: [
      { name: 'quantity', label: 'Quantidade', type: 'number', required: true, min: 0 },
      { name: 'minimum_quantity', label: 'Quantidade mínima', type: 'number', required: true, min: 0 },
      { name: 'location', label: 'Localização' },
    ],
    displayFields: [{ key: 'quantity', label: 'Quantidade' }, { key: 'minimum_quantity', label: 'Mínimo' }, { key: 'location', label: 'Local' }],
  },
  pedidos: {
    title: 'Pedidos',
    description: 'Acompanhe os pedidos registrados.',
    table: 'orders',
    searchFields: ['customer_name', 'customer_phone', 'status'],
    filterField: 'status',
    filterOptions: [{ value: 'pending', label: 'Pendente' }, { value: 'confirmed', label: 'Confirmado' }, { value: 'completed', label: 'Concluído' }, { value: 'cancelled', label: 'Cancelado' }],
    fields: [
      { name: 'customer_name', label: 'Nome do cliente', required: true },
      { name: 'customer_phone', label: 'Telefone', required: true },
      { name: 'status', label: 'Status', type: 'select', required: true, options: [{ value: 'pending', label: 'Pendente' }, { value: 'confirmed', label: 'Confirmado' }, { value: 'completed', label: 'Concluído' }, { value: 'cancelled', label: 'Cancelado' }] },
      { name: 'total', label: 'Total', type: 'number', required: true, min: 0 },
      { name: 'notes', label: 'Observações', type: 'textarea' },
    ],
    displayFields: [{ key: 'customer_name', label: 'Cliente' }, { key: 'total', label: 'Total' }, { key: 'status', label: 'Status' }, { key: 'created_at', label: 'Criado em' }],
  },
  paginas: {
    title: 'Páginas',
    description: 'Gerencie páginas públicas e metadados.',
    table: 'pages',
    orderField: 'updated_at',
    searchFields: ['title', 'slug', 'body'],
    fields: [
      { name: 'title', label: 'Título', required: true },
      { name: 'slug', label: 'Slug', required: true },
      { name: 'meta_description', label: 'Descrição para mecanismos de busca', type: 'textarea' },
      { name: 'body', label: 'Conteúdo', type: 'textarea', required: true },
      { name: 'published', label: 'Publicada', type: 'checkbox' },
    ],
    displayFields: [{ key: 'title', label: 'Página' }, { key: 'slug', label: 'Slug' }, { key: 'published', label: 'Publicação' }],
  },
  imagens: {
    title: 'Imagens',
    description: 'Gerencie referências de imagens armazenadas.',
    table: 'images',
    searchFields: ['title', 'area', 'alt_text'],
    fields: [
      { name: 'title', label: 'Título', required: true },
      { name: 'storage_path', label: 'Caminho no Storage', required: true },
      { name: 'public_url', label: 'URL pública', required: true },
      { name: 'area', label: 'Área do site' },
      { name: 'alt_text', label: 'Texto alternativo' },
      { name: 'active', label: 'Ativa', type: 'checkbox' },
    ],
    displayFields: [{ key: 'title', label: 'Imagem' }, { key: 'area', label: 'Área' }, { key: 'active', label: 'Situação' }],
  },
  usuarios: {
    title: 'Usuários e permissões',
    description: 'Controle quais contas autenticadas têm acesso administrativo.',
    table: 'admin_profiles',
    searchFields: ['display_name', 'role'],
    fields: [
      { name: 'id', label: 'UUID do usuário no Auth', required: true },
      { name: 'display_name', label: 'Nome de exibição', required: true },
      { name: 'role', label: 'Perfil' },
      { name: 'active', label: 'Acesso ativo', type: 'checkbox' },
    ],
    displayFields: [{ key: 'display_name', label: 'Usuário' }, { key: 'role', label: 'Perfil' }, { key: 'active', label: 'Acesso' }],
  },
}

function displayValue(value: unknown) {
  if (typeof value === 'boolean') return value ? 'Sim' : 'Não'
  if (value == null || value === '') return '—'
  if (typeof value === 'string' && /^\d{4}-/.test(value)) return new Date(value).toLocaleString('pt-BR')
  return String(value)
}

export function AdminDataPage({ config }: { config: AdminDataConfig }) {
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [operation, setOperation] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Row | null>(null)
  const [form, setForm] = useState<Record<string, string | boolean>>({})
  const [deleteTarget, setDeleteTarget] = useState<Row | null>(null)

  const load = async () => {
    if (!supabase) {
      setError('Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.')
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    const { data, error: loadError } = await supabase
      .from(config.table)
      .select('*')
      .order(config.orderField ?? 'created_at', { ascending: false })
    if (loadError) setError(loadError.message)
    else setRows((data ?? []) as Row[])
    setLoading(false)
  }

  useEffect(() => { queueMicrotask(() => void load()) }, [config.table])

  const filteredRows = useMemo(() => rows.filter((row) => {
    const matchesSearch = !search || config.searchFields.some((key) => String(row[key] ?? '').toLowerCase().includes(search.toLowerCase()))
    const matchesFilter = !filter || !config.filterField || String(row[config.filterField]) === filter
    return matchesSearch && matchesFilter
  }), [rows, search, filter, config])

  const openCreate = () => {
    setEditing(null)
    setForm(Object.fromEntries(config.fields.map((field) => [field.name, field.type === 'checkbox' ? true : ''])))
    setDialogOpen(true)
  }

  const openEdit = (row: Row) => {
    setEditing(row)
    setForm(Object.fromEntries(config.fields.map((field) => [field.name, field.type === 'checkbox' ? Boolean(row[field.name]) : String(row[field.name] ?? '')])))
    setDialogOpen(true)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setOperation(true)
    setError('')
    setSuccess('')
    const payload: Record<string, unknown> = { ...form }
    config.fields.forEach((field) => {
      if (field.type === 'number') payload[field.name] = payload[field.name] === '' ? null : Number(payload[field.name])
      if (field.type === 'datetime-local' && typeof payload[field.name] === 'string' && payload[field.name]) payload[field.name] = new Date(payload[field.name] as string).toISOString()
    })
    const response = editing
      ? await supabase.from(config.table).update(payload).eq('id', editing.id)
      : await supabase.from(config.table).insert(payload)
    setOperation(false)
    if (response.error) setError(response.error.message)
    else {
      setSuccess(editing ? 'Registro atualizado com sucesso.' : 'Registro cadastrado com sucesso.')
      setDialogOpen(false)
      await load()
    }
  }

  const remove = async () => {
    if (!supabase || !deleteTarget) return
    setOperation(true)
    setError('')
    const { error: removeError } = await supabase.from(config.table).delete().eq('id', deleteTarget.id)
    setOperation(false)
    setDeleteTarget(null)
    if (removeError) setError(removeError.message)
    else {
      setSuccess('Registro excluído com sucesso.')
      await load()
    }
  }

  return (
    <section className="admin-page">
      <header className="page-intro">
        <p className="eyebrow">Administração · Barbearia Kratos</p>
        <h1>{config.title}</h1>
        <p className="page-intro__description">{config.description}</p>
      </header>

      {error && <Alert variant="error" title="Não foi possível concluir">{error}</Alert>}
      {success && <Alert variant="success" title="Operação concluída">{success}</Alert>}

      <div className="admin-toolbar">
        <InputField id={`${config.table}-search`} label="Pesquisar" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Digite para pesquisar" />
        {config.filterField && (
          <SelectField id={`${config.table}-filter`} label="Filtrar" value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="">Todos</option>
            {config.filterOptions?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </SelectField>
        )}
        <Button onClick={openCreate}>Novo registro</Button>
      </div>

      <div className="admin-table-wrap">
        {loading ? (
          <div className="admin-loading" role="status">Carregando registros…</div>
        ) : filteredRows.length === 0 ? (
          <div className="admin-empty">Nenhum registro encontrado.</div>
        ) : (
          <table className="admin-table">
            <thead><tr>{config.displayFields.map((field) => <th key={field.key}>{field.label}</th>)}<th>Ações</th></tr></thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  {config.displayFields.map((field) => <td key={field.key}>{displayValue(row[field.key])}</td>)}
                  <td><div className="admin-actions"><Button variant="secondary" size="small" onClick={() => openEdit(row)}>Editar</Button><Button variant="danger" size="small" onClick={() => setDeleteTarget(row)}>Excluir</Button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={dialogOpen} title={editing ? `Editar ${config.title}` : `Novo ${config.title}`} description="Preencha os campos obrigatórios antes de salvar." onOpenChange={setDialogOpen}>
        <form className="admin-form" onSubmit={submit}>
          <div className="admin-form__grid">
            {config.fields.map((field) => field.type === 'textarea' ? (
              <TextareaField key={field.name} id={field.name} label={field.label} required={field.required} value={String(form[field.name] ?? '')} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))} />
            ) : field.type === 'select' ? (
              <SelectField key={field.name} id={field.name} label={field.label} required={field.required} value={String(form[field.name] ?? '')} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}>
                <option value="">Selecione</option>
                {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </SelectField>
            ) : field.type === 'checkbox' ? (
              <label className="admin-checkbox" key={field.name}><input type="checkbox" checked={Boolean(form[field.name])} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.checked }))} />{field.label}</label>
            ) : (
              <InputField key={field.name} id={field.name} label={field.label} type={field.type ?? 'text'} required={field.required} min={field.min} value={String(form[field.name] ?? '')} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))} />
            ))}
          </div>
          <div className="dialog__actions"><Button variant="ghost" onClick={() => setDialogOpen(false)}>Cancelar</Button><Button type="submit" loading={operation}>Salvar</Button></div>
        </form>
      </Dialog>

      <Dialog open={Boolean(deleteTarget)} title="Confirmar exclusão" description="Esta ação não pode ser desfeita." onOpenChange={(open) => { if (!open) setDeleteTarget(null) }}>
        <div className="dialog__actions"><Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancelar</Button><Button variant="danger" loading={operation} onClick={remove}>Excluir registro</Button></div>
      </Dialog>
    </section>
  )
}
