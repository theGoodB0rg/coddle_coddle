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

export const DEFAULT_SITE_URL = 'https://thegoodb0rg.github.io/coddle_coddle'
export const DEFAULT_TITLE = 'Coddle – Daily Coding Challenge'
export const DEFAULT_DESCRIPTION =
  'Can you guess the output? A daily code snippet challenge for developers. New puzzle every day at 00:00 UTC.'
export const DEFAULT_IMAGE_PATH = '/social-card.png'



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
    genre: 'Trivia Game',
    gameItem: {
      '@type': 'Thing',
      name: 'Code Snippet'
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
