#!/usr/bin/env node
/* eslint-disable no-console */

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

import axios from 'axios'
import { load } from 'cheerio'
import fetch from 'node-fetch'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'static-data', 'words.json')

const WORD_PATTERN = /^[A-Z]{5}$/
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

const CATEGORY_SETS = {
  language: new Set(['FORTH', 'SCALA', 'SWIFT', 'COBOL', 'OCAML']),
  tool: new Set(['NGINX', 'REDIS', 'MYSQL', 'MONGO', 'EMACS'])
}

const KNOWN_DEFINITIONS = new Map([
  ['STACK', 'Last-in-first-out data structure used by compilers and runtimes'],
  ['QUEUE', 'First-in-first-out data structure for scheduling work'],
  ['ASYNC', 'Non-blocking programming pattern for concurrent operations'],
  ['MERGE', 'Combine multiple code changes into a single branch'],
  ['CACHE', 'Memory layer that stores frequently accessed data'],
  ['DEBUG', 'Systematically identify and remove defects in code'],
  ['FETCH', 'Retrieve data from a remote resource over the network'],
  ['SWIFT', 'Apple’s modern programming language for iOS and macOS'],
  ['SCALA', 'Hybrid functional and object-oriented language on the JVM'],
  ['COBOL', 'Legacy financial and business programming language'],
  ['MYSQL', 'Open-source relational database management system'],
  ['NGINX', 'High-performance HTTP and reverse proxy server'],
  ['REDIS', 'In-memory key-value data store used for caching'],
  ['TOKEN', 'Opaque string representing authentication or authorization state'],
  ['PROXY', 'Server that forwards client requests to upstream targets'],
  ['OCAML', 'Functional programming language blending objects and modules']
])

const FALLBACK_WORDS = [
  { word: 'STACK', source: 'fallback' },
  { word: 'QUEUE', source: 'fallback' },
  { word: 'ASYNC', source: 'fallback' },
  { word: 'MERGE', source: 'fallback' },
  { word: 'CACHE', source: 'fallback' },
  { word: 'DEBUG', source: 'fallback' },
  { word: 'FETCH', source: 'fallback' },
  { word: 'SWIFT', source: 'fallback' },
  { word: 'SCALA', source: 'fallback' },
  { word: 'MYSQL', source: 'fallback' }
]

function extractCandidates(text) {
  return text
    .split(/[^A-Za-z]/)
    .filter(Boolean)
    .map((token) => token.toUpperCase())
    .filter((token) => WORD_PATTERN.test(token))
}

function estimateDifficulty(word) {
  const score = word.split('').reduce((acc, letter) => acc + (LETTER_FREQUENCY.get(letter) ?? 1), 0)
  if (score >= 40) return 1
  if (score >= 35) return 2
  if (score >= 30) return 3
  if (score >= 25) return 4
  return 5
}

function categorizeWord(word) {
  if (CATEGORY_SETS.language.has(word)) return 'language'
  if (CATEGORY_SETS.tool.has(word)) return 'tool'
  if (/ING$/.test(word) || ['MERGE', 'DEBUG', 'INPUT', 'PRINT', 'GUESS'].includes(word))
    return 'action'
  return 'concept'
}

function createDefinition(word, category) {
  if (KNOWN_DEFINITIONS.has(word)) {
    return KNOWN_DEFINITIONS.get(word)
  }
  switch (category) {
    case 'language':
      return `${word} is a programming language used in developer workflows.`
    case 'tool':
      return `${word} is a developer tool or service commonly used in modern stacks.`
    case 'action':
      return `${word} describes an action developers perform during coding.`
    default:
      return `${word} is a programming concept frequently referenced by developers.`
  }
}

async function fetchHtml(url) {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'coddle-wordlist-generator/1.0'
    },
    timeout: 15000
  })
  return response.data
}

async function gatherFromWikipediaGlossary() {
  try {
    const html = await fetchHtml(
      'https://en.wikipedia.org/wiki/Glossary_of_computer_programming_terms'
    )
    const $ = load(html)
    const words = new Set()
    $('#mw-content-text li').each((_, element) => {
      extractCandidates($(element).text()).forEach((word) => words.add(word))
    })
    return [...words]
  } catch (error) {
    console.warn('⚠️  Wikipedia glossary request failed:', error?.message ?? error)
    return []
  }
}

async function gatherFromWikipediaLanguages() {
  try {
    const html = await fetchHtml('https://en.wikipedia.org/wiki/List_of_programming_languages')
    const $ = load(html)
    const words = new Set()
    $('div.div-col li').each((_, element) => {
      const text = $(element).text()
      extractCandidates(text).forEach((word) => words.add(word))
    })
    return [...words]
  } catch (error) {
    console.warn('⚠️  Wikipedia languages request failed:', error?.message ?? error)
    return []
  }
}

async function gatherFromMdnGlossary() {
  try {
    const html = await fetchHtml('https://developer.mozilla.org/en-US/docs/Glossary')
    const $ = load(html)
    const words = new Set()
    $('main a').each((_, element) => {
      const text = $(element).text()
      extractCandidates(text).forEach((word) => words.add(word))
    })
    return [...words]
  } catch (error) {
    console.warn('⚠️  MDN glossary request failed:', error?.message ?? error)
    return []
  }
}

async function gatherFromDevTo() {
  try {
    const html = await fetchHtml('https://dev.to/tags')
    const $ = load(html)
    const words = new Set()
    $('a.crayons-tag__link').each((_, element) => {
      const text = $(element).text()
      extractCandidates(text).forEach((word) => words.add(word))
    })
    return [...words]
  } catch (error) {
    console.warn('⚠️  Dev.to tags request failed:', error?.message ?? error)
    return []
  }
}

async function gatherFromStackOverflow() {
  try {
    const url =
      'https://api.stackexchange.com/2.3/tags?pagesize=100&order=desc&sort=popular&site=stackoverflow'
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'coddle-wordlist-generator/1.0'
      },
      timeout: 15000
    })
    const json = await response.json()
    if (!json.items) return []
    return json.items
      .map((item) => String(item.name ?? ''))
      .flatMap((name) => extractCandidates(name))
  } catch (error) {
    console.warn('⚠️  Stack Overflow tags request failed:', error?.message ?? error)
    return []
  }
}

function normalizeWords(words, source) {
  return words.map((word) => ({ word, source }))
}

function consolidateWords(entries) {
  const registry = new Map()
  for (const entry of entries) {
    const word = entry.word.toUpperCase()
    if (!WORD_PATTERN.test(word)) continue
    const record = registry.get(word) ?? { word, sources: new Set() }
    record.sources.add(entry.source)
    registry.set(word, record)
  }
  return registry
}

async function main() {
  console.time('wordlist')
  console.log('⏳ Generating wordlist from developer sources...')

  const results = await Promise.allSettled([
    gatherFromWikipediaGlossary(),
    gatherFromWikipediaLanguages(),
    gatherFromMdnGlossary(),
    gatherFromDevTo(),
    gatherFromStackOverflow()
  ])

  const collected = []
  const sourceNames = [
    'wikipedia:glossary',
    'wikipedia:languages',
    'mdn:glossary',
    'devto:tags',
    'stackoverflow:tags'
  ]

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      collected.push(...normalizeWords(result.value, sourceNames[index]))
    } else {
      console.warn(
        `⚠️  Source ${sourceNames[index]} failed:`,
        result.reason?.message ?? result.reason
      )
    }
  })

  if (collected.length === 0) {
    console.warn('⚠️  No dynamic sources succeeded; falling back to curated list.')
    collected.push(...FALLBACK_WORDS)
  }

  const registry = consolidateWords(collected)

  for (const fallback of FALLBACK_WORDS) {
    const word = fallback.word
    if (!registry.has(word)) {
      registry.set(word, { word, sources: new Set([fallback.source]) })
    }
  }

  const transform = (word) => {
    const category = categorizeWord(word)
    const difficulty = estimateDifficulty(word)
    const definition = createDefinition(word, category)
    return { word, category, difficulty, definition }
  }

  const prioritized = []
  for (const fallback of FALLBACK_WORDS) {
    const entry = registry.get(fallback.word)
    if (entry) {
      prioritized.push(transform(entry.word))
      registry.delete(fallback.word)
    } else {
      prioritized.push(transform(fallback.word))
    }
  }

  const remainder = [...registry.values()]
    .map(({ word }) => transform(word))
    .sort((a, b) => a.word.localeCompare(b.word, 'en'))

  const payload = [...prioritized, ...remainder]

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true })
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')

  console.log(`✅ Generated ${payload.length} words → ${path.relative(process.cwd(), OUTPUT_PATH)}`)
  console.timeEnd('wordlist')
}

main().catch((error) => {
  console.error('❌ Failed to generate wordlist:', error)
  process.exitCode = 1
})
