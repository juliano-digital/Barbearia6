import { supabase } from '@/lib/supabase'

export type PublicCollection = 'services' | 'professionals' | 'products' | 'galleries'

export interface PublicListing {
  slug: string
  title: string
  summary: string
  description: string
  imageUrl?: string
}

export interface PublicSiteProfile {
  name: string
  tagline: string
  description: string
  address: string
  phone: string
  phoneDigits: string
  openingHours: string
}

export const demoPublicContent: {
  source: 'demo'
  site: PublicSiteProfile
  collections: Record<PublicCollection, PublicListing[]>
} = {
  source: 'demo',
  site: {
    name: 'Barbearia Kratos',
    tagline: 'Estilo com a sua identidade.',
    description:
      'Conheça a Barbearia Kratos em Canoas. Consulte os serviços e fale diretamente com a equipe.',
    address: 'Rua Farroupilha, 4545, Canoas - RS',
    phone: '(51) 99999-9999',
    phoneDigits: '5551999999999',
    openingHours: 'Domingo a sexta-feira, das 9h às 18h',
  },
  collections: {
    services: [],
    professionals: [],
    products: [],
    galleries: [],
  },
}

export async function listPublicItems(collection: PublicCollection): Promise<PublicListing[]> {
  if (!supabase) return []
  const tableMap: Record<PublicCollection, string> = {
    services: 'services',
    professionals: 'professionals',
    products: 'products',
    galleries: 'images',
  }
  const { data, error } = await supabase
    .from(tableMap[collection])
    .select('*')
    .eq('active', true)
  if (error) throw error
  return (data ?? []).map((item) => {
    const listing: PublicListing = {
    slug: String(item.slug ?? item.id),
    title: String(item.name ?? item.title ?? ''),
    summary: String(item.summary ?? item.bio ?? item.alt_text ?? ''),
    description: String(item.description ?? item.bio ?? ''),
    }
    const imageUrl = item.image_url ? String(item.image_url) : item.public_url ? String(item.public_url) : undefined
    if (imageUrl) listing.imageUrl = imageUrl
    return listing
  })
}

export async function getPublicItem(
  collection: PublicCollection,
  slug: string,
): Promise<PublicListing | null> {
  const items = await listPublicItems(collection)
  return items.find((item) => item.slug === slug) ?? null
}

export async function getInstitutionalProfile(): Promise<PublicSiteProfile | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('institutional_info')
    .select('*')
    .eq('id', 'main')
    .maybeSingle()
  if (error) throw error
  if (!data) return null
  return {
    name: String(data.name ?? ''),
    tagline: String(data.tagline ?? ''),
    description: String(data.description ?? ''),
    address: String(data.address ?? ''),
    phone: String(data.phone ?? ''),
    phoneDigits: String(data.phone_digits ?? ''),
    openingHours: String(data.opening_hours ?? ''),
  }
}

export async function getPublicContentBlocks(
  area: string,
): Promise<Record<string, string>> {
  if (!supabase) return {}
  const { data, error } = await supabase
    .from('content_blocks')
    .select('key,content')
    .eq('area', area)
  if (error) throw error
  return Object.fromEntries((data ?? []).map((item) => [String(item.key), String(item.content ?? '')]))
}
