#!/usr/bin/env node
/* eslint-disable no-console */

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const WORDLIST_PATH = path.join(ROOT_DIR, 'src', 'static-data', 'words.json')
const WORD_PATTERN = /^[A-Z]{5}$/
const CATEGORY_PATTERN = /^(concept|action|tool|language)$/

async function loadWordlist() {
  const raw = await fs.readFile(WORDLIST_PATH, 'utf8')
  try {
    return JSON.parse(raw)
  } catch (error) {
    throw new Error(`Wordlist JSON is malformed: ${error.message}`)
  }
}

function validateEntry(entry, index, seen) {
  if (typeof entry !== 'object' || entry === null) {
    throw new Error(`Entry at index ${index} is not an object.`)
  }

  const { word, category, difficulty, definition } = entry

  if (!word || typeof word !== 'string' || !WORD_PATTERN.test(word)) {
    throw new Error(`Entry ${index} has invalid word value: ${word}`)
  }

  if (seen.has(word)) {
    throw new Error(`Duplicate word detected: ${word}`)
  }
  seen.add(word)

  if (!CATEGORY_PATTERN.test(category)) {
    throw new Error(`Entry ${word} has invalid category: ${category}`)
  }

  if (typeof difficulty !== 'number' || difficulty < 1 || difficulty > 5) {
    throw new Error(`Entry ${word} has invalid difficulty: ${difficulty}`)
  }

  if (!definition || typeof definition !== 'string' || definition.length < 10) {
    throw new Error(`Entry ${word} has invalid or too-short definition.`)
  }
}

async function main() {
  console.log('🔍 Validating wordlist...')
  const payload = await loadWordlist()

  if (!Array.isArray(payload) || payload.length === 0) {
    throw new Error('Wordlist must be a non-empty array of entries.')
  }

  const seen = new Set()
  payload.forEach((entry, index) => validateEntry(entry, index, seen))

  console.log(`✅ Wordlist validation passed for ${payload.length} entries.`)
}

main().catch((error) => {
  console.error('❌ Wordlist validation failed:', error)
  process.exitCode = 1
})
