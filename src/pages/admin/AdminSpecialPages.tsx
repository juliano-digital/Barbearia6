import { useEffect, useState, type FormEvent } from 'react'
import { Alert, Button, Card, CardContent, CardHeader, CardTitle, InputField, TextareaField } from '@/components/ui'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'

export function DashboardPage() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) { queueMicrotask(() => { setError('Supabase não configurado.'); setLoading(false) }); return }
    const client = supabase
    Promise.all(['appointments', 'services', 'professionals', 'products', 'orders'].map(async (table) => {
      const { count, error: countError } = await client.from(table).select('*', { count: 'exact', head: true })
      if (countError) throw countError
      return [table, count ?? 0] as const
    })).then((entries) => setCounts(Object.fromEntries(entries))).catch((reason: Error) => setError(reason.message)).finally(() => setLoading(false))
  }, [])

  const cards = [
    ['appointments', 'Agendamentos'],
    ['services', 'Serviços'],
    ['professionals', 'Profissionais'],
    ['products', 'Produtos'],
    ['orders', 'Pedidos'],
  ] as const

  return (
    <section className="admin-page">
      <header className="page-intro"><p className="eyebrow">Administração · Barbearia Kratos</p><h1>Painel administrativo</h1><p className="page-intro__description">Visão geral dos dados operacionais.</p></header>
      {error && <Alert variant="error" title="Erro ao carregar indicadores">{error}</Alert>}
      {loading ? <div className="admin-loading">Carregando indicadores…</div> : (
        <div className="admin-stat-grid">
          {cards.map(([key, label]) => <Card key={key}><CardHeader><CardTitle>{label}</CardTitle></CardHeader><CardContent><strong className="admin-stat">{counts[key] ?? 0}</strong></CardContent></Card>)}
        </div>
      )}
    </section>
  )
}

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) { setError('Supabase não configurado.'); return }
    setLoading(true)
    setError('')
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (loginError) setError(loginError.message)
    else window.location.assign('/admin')
  }

  return (
    <main className="admin-login">
      <Card><CardHeader><CardTitle>Acesso administrativo</CardTitle></CardHeader><CardContent>
        {!isSupabaseConfigured && <Alert variant="warning" title="Configuração necessária">Configure as variáveis do Supabase antes de acessar.</Alert>}
        {error && <Alert variant="error" title="Não foi possível entrar">{error}</Alert>}
        <form className="admin-form" onSubmit={submit}>
          <InputField id="login-email" label="E-mail" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <InputField id="login-password" label="Senha" type="password" required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <Button type="submit" fullWidth loading={loading}>Entrar</Button>
        </form>
      </CardContent></Card>
    </main>
  )
}

const institutionalFields = [
  ['name', 'Nome da empresa'], ['tagline', 'Slogan'], ['description', 'Descrição'],
  ['address', 'Endereço'], ['phone', 'Telefone'], ['phone_digits', 'Telefone para WhatsApp'],
  ['opening_hours', 'Horário de funcionamento'], ['email', 'E-mail'], ['instagram', 'Instagram'],
] as const

export function InstitutionalPage() {
  const [form, setForm] = useState<Record<string, string>>({ id: 'main' })
  const [loading, setLoading] = useState(true)
  const [operation, setOperation] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!supabase) { queueMicrotask(() => { setError('Supabase não configurado.'); setLoading(false) }); return }
    supabase.from('institutional_info').select('*').eq('id', 'main').maybeSingle().then(({ data, error: loadError }) => {
      if (loadError) setError(loadError.message)
      if (data) setForm(data as Record<string, string>)
      setLoading(false)
    })
  }, [])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setOperation(true)
    setError('')
    setSuccess('')
    const { error: saveError } = await supabase.from('institutional_info').upsert({ ...form, id: 'main', updated_at: new Date().toISOString() })
    setOperation(false)
    if (saveError) setError(saveError.message)
    else setSuccess('Informações institucionais atualizadas.')
  }

  return (
    <section className="admin-page"><header className="page-intro"><p className="eyebrow">Administração</p><h1>Informações institucionais</h1><p className="page-intro__description">Dados exibidos nas áreas públicas do site.</p></header>
      {error && <Alert variant="error" title="Erro">{error}</Alert>}
      {success && <Alert variant="success" title="Operação concluída">{success}</Alert>}
      {loading ? <div className="admin-loading">Carregando informações…</div> : (
        <form className="admin-form admin-form--wide" onSubmit={submit}>
          {institutionalFields.map(([key, label]) => key === 'description' || key === 'tagline'
            ? <TextareaField key={key} id={key} label={label} value={form[key] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} />
            : <InputField key={key} id={key} label={label} value={form[key] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} />)}
          <Button type="submit" loading={operation}>Salvar informações</Button>
        </form>
      )}
    </section>
  )
}

export function SettingsPage() {
  const [value, setValue] = useState('{}')
  const [loading, setLoading] = useState(true)
  const [operation, setOperation] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!supabase) { queueMicrotask(() => { setError('Supabase não configurado.'); setLoading(false) }); return }
    supabase.from('app_settings').select('value').eq('id', 'general').maybeSingle().then(({ data, error: loadError }) => {
      if (loadError) setError(loadError.message)
      if (data) setValue(JSON.stringify(data.value, null, 2))
      setLoading(false)
    })
  }, [])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    let parsed: unknown
    try { parsed = JSON.parse(value) } catch { setError('Informe um JSON válido.'); return }
    if (!supabase) return
    setOperation(true)
    setError('')
    setSuccess('')
    const { error: saveError } = await supabase.from('app_settings').upsert({ id: 'general', value: parsed, updated_at: new Date().toISOString() })
    setOperation(false)
    if (saveError) setError(saveError.message)
    else setSuccess('Configurações gerais atualizadas.')
  }

  return (
    <section className="admin-page"><header className="page-intro"><p className="eyebrow">Administração</p><h1>Configurações gerais</h1><p className="page-intro__description">Preferências operacionais armazenadas no Supabase.</p></header>
      {error && <Alert variant="error" title="Erro">{error}</Alert>}
      {success && <Alert variant="success" title="Operação concluída">{success}</Alert>}
      {loading ? <div className="admin-loading">Carregando configurações…</div> : (
        <form className="admin-form admin-form--wide" onSubmit={submit}>
          <TextareaField id="settings-json" label="Configuração JSON" required value={value} onChange={(event) => setValue(event.target.value)} rows={16} />
          <Button type="submit" loading={operation}>Salvar configurações</Button>
        </form>
      )}
    </section>
  )
}

export function ContentPage() {
  type Block = { id: string; area: string; key: string; label: string; content: string; content_type: string }
  const [blocks, setBlocks] = useState<Block[]>([])
  const [loading, setLoading] = useState(true)
  const [operation, setOperation] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const load = async () => {
    if (!supabase) { setError('Supabase não configurado.'); setLoading(false); return }
    const { data, error: loadError } = await supabase.from('content_blocks').select('*').order('area').order('key')
    if (loadError) setError(loadError.message)
    else setBlocks((data ?? []) as Block[])
    setLoading(false)
  }
  useEffect(() => { queueMicrotask(() => void load()) }, [])

  const save = async (block: Block) => {
    if (!supabase) return
    setOperation(true)
    setError('')
    setSuccess('')
    const { error: saveError } = await supabase.from('content_blocks').update({ content: block.content, label: block.label, updated_at: new Date().toISOString() }).eq('id', block.id)
    setOperation(false)
    if (saveError) setError(saveError.message)
    else setSuccess('Conteúdo atualizado no site.')
  }

  const areas = [...new Set(blocks.map((block) => block.area))]
  return (
    <section className="admin-page"><header className="page-intro"><p className="eyebrow">Administração</p><h1>Gerenciamento de conteúdo</h1><p className="page-intro__description">Edite os textos por área sem alterar o código.</p></header>
      {error && <Alert variant="error" title="Erro">{error}</Alert>}
      {success && <Alert variant="success" title="Operação concluída">{success}</Alert>}
      {loading ? <div className="admin-loading">Carregando conteúdo…</div> : areas.length === 0 ? <Alert variant="info" title="Nenhum bloco configurado">Cadastre blocos editáveis na tabela content_blocks.</Alert> :
        <div className="admin-content-areas">{areas.map((area) => <Card key={area}><CardHeader><CardTitle>{area}</CardTitle></CardHeader><CardContent><div className="admin-form">{blocks.filter((block) => block.area === area).map((block) => <div className="admin-content-block" key={block.id}>
          {block.content_type === 'textarea'
            ? <TextareaField id={`content-${block.id}`} label={block.label} value={block.content} onChange={(event) => setBlocks((current) => current.map((item) => item.id === block.id ? { ...item, content: event.target.value } : item))} />
            : <InputField id={`content-${block.id}`} label={block.label} value={block.content} onChange={(event) => setBlocks((current) => current.map((item) => item.id === block.id ? { ...item, content: event.target.value } : item))} />}
          <Button size="small" loading={operation} onClick={() => save(block)}>Salvar bloco</Button>
        </div>)}</div></CardContent></Card>)}</div>}
    </section>
  )
}
