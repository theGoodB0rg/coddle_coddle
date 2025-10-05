export interface SeoOptions {
  title?: string
  description?: string
  path?: string
  canonical?: string
  image?: string
  siteUrl?: string
  type?: string
  twitterCard?: 'summary' | 'summary_large_image'
  locale?: string
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>
}

export interface SeoHeadPayload {
  title: string
  meta: Array<Record<string, string>>
  link: Array<Record<string, string>>
  script: Array<Record<string, string>>
}

export interface GameSchemaOptions {
  name?: string
  description?: string
  url: string
  image: string
  providerName?: string
  providerUrl?: string
}

export interface WebSiteSchemaOptions {
  name?: string
  description?: string
  url: string
  image: string
}

export const DEFAULT_SITE_URL = 'https://coddle.dev'
export const DEFAULT_TITLE = 'Coddle – Daily Coding Word Game'
export const DEFAULT_DESCRIPTION =
  'Guess the 5-letter programming term in 6 tries. New coding word every day. Test your developer vocabulary!'
export const DEFAULT_IMAGE_PATH = '/social-card.png'

const LETTER_FREQUENCY = new Map([
  ['E', 12.7],
  ['T', 9.1],
  ['A', 8.2],
  ['O', 7.5],
  ['I', 7.0],
  ['N', 6.7],
  ['S', 6.3],
  ['H', 6.1],
  ['R', 6.0],
  ['D', 4.3],
  ['L', 4.0],
  ['C', 2.8],
  ['U', 2.8],
  ['M', 2.4],
  ['W', 2.4],
  ['F', 2.2],
  ['G', 2.0],
  ['Y', 2.0],
  ['P', 1.9],
  ['B', 1.5],
  ['V', 1.0],
  ['K', 0.8],
  ['J', 0.2],
  ['X', 0.2],
  ['Q', 0.1],
  ['Z', 0.1]
])

function resolveSiteUrl(candidate?: string): string {
  if (!candidate) {
    return DEFAULT_SITE_URL
  }
  return candidate.replace(/\/+$/, '')
}

export function resolveCanonicalPath(siteUrl?: string, path?: string): string {
  const base = resolveSiteUrl(siteUrl)
  if (!path || path === '/' || path.trim() === '') {
    return base
  }
  const normalizedPath = `/${path.replace(/^\/+/, '').replace(/\/+$/, '')}`
  return `${base}${normalizedPath}`
}

function resolveImageUrl(siteUrl?: string, imagePath?: string): string {
  const base = resolveSiteUrl(siteUrl)
  const path =
    imagePath && imagePath.startsWith('http')
      ? imagePath
      : `${base}${imagePath ?? DEFAULT_IMAGE_PATH}`
  return path
}

function buildMetaEntries(
  options: Required<Pick<SeoOptions, 'description'>> & {
    title: string
    url: string
    image: string
    type: string
    locale: string
    twitterCard: 'summary' | 'summary_large_image'
  }
): Array<Record<string, string>> {
  return [
    { name: 'description', content: options.description },
    { property: 'og:type', content: options.type },
    { property: 'og:title', content: options.title },
    { property: 'og:description', content: options.description },
    { property: 'og:url', content: options.url },
    { property: 'og:image', content: options.image },
    { property: 'og:site_name', content: 'Coddle' },
    { property: 'og:locale', content: options.locale },
    { name: 'twitter:card', content: options.twitterCard },
    { name: 'twitter:title', content: options.title },
    { name: 'twitter:description', content: options.description },
    { name: 'twitter:image', content: options.image }
  ]
}

export function buildSeoHead(options: SeoOptions = {}): SeoHeadPayload {
  const title = options.title ?? DEFAULT_TITLE
  const description = options.description ?? DEFAULT_DESCRIPTION
  const url = options.canonical ?? resolveCanonicalPath(options.siteUrl, options.path)
  const imageUrl = resolveImageUrl(options.siteUrl, options.image ?? DEFAULT_IMAGE_PATH)
  const type = options.type ?? 'website'
  const locale = options.locale ?? 'en_US'
  const twitterCard = options.twitterCard ?? 'summary_large_image'
  const meta = buildMetaEntries({
    title,
    description,
    url,
    image: imageUrl,
    type,
    locale,
    twitterCard
  })
  const link: SeoHeadPayload['link'] = [{ rel: 'canonical', href: url }]

  const scripts: SeoHeadPayload['script'] = []
  const structuredData = Array.isArray(options.structuredData)
    ? options.structuredData
    : options.structuredData
      ? [options.structuredData]
      : []

  for (const schema of structuredData) {
    scripts.push({
      type: 'application/ld+json',
      children: JSON.stringify(schema)
    })
  }

  return {
    title,
    meta,
    link,
    script: scripts
  }
}

export function createGameJsonLd(options: GameSchemaOptions): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Game',
    name: options.name ?? DEFAULT_TITLE,
    description: options.description ?? DEFAULT_DESCRIPTION,
    url: options.url,
    image: options.image,
    genre: 'Word Game',
    gameItem: {
      '@type': 'Thing',
      name: 'Programming Term'
    },
    publisher: {
      '@type': 'Organization',
      name: options.providerName ?? 'Coddle',
      url: options.providerUrl ?? options.url
    }
  }
}

export function createWebSiteJsonLd(options: WebSiteSchemaOptions): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: options.name ?? DEFAULT_TITLE,
    description: options.description ?? DEFAULT_DESCRIPTION,
    url: options.url,
    image: options.image,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${options.url}/?s={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  }
}

export function estimateWordDifficulty(word: string): number {
  const upper = word.toUpperCase()
  if (!/^\p{L}{5}$/u.test(upper)) {
    return 3
  }
  const score = upper
    .split('')
    .reduce((acc, letter) => acc + (LETTER_FREQUENCY.get(letter) ?? 1), 0)
  if (score >= 40) return 1
  if (score >= 35) return 2
  if (score >= 30) return 3
  if (score >= 25) return 4
  return 5
}
