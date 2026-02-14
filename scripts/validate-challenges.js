/**
 * validate-challenges.js
 * Validates the integrity of static-data/challenges.json
 */
import { readFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const CHALLENGES_PATH = resolve(__dirname, '../src/static-data/challenges.json')

const VALID_DIFFICULTIES = ['easy', 'medium', 'hard']
const REQUIRED_FIELDS = ['id', 'language', 'title', 'code', 'options', 'answerIndex', 'difficulty', 'explanation', 'tags']

async function main() {
    console.log('🔍 Validating challenges.json...\n')

    const raw = await readFile(CHALLENGES_PATH, 'utf-8')
    const challenges = JSON.parse(raw)

    if (!Array.isArray(challenges)) {
        console.error('❌ challenges.json must be an array')
        process.exit(1)
    }

    const errors = []
    const ids = new Set()

    for (let i = 0; i < challenges.length; i++) {
        const c = challenges[i]
        const prefix = `  Challenge [${i}] (id=${c.id ?? '?'})`

        // Check required fields
        for (const field of REQUIRED_FIELDS) {
            if (c[field] === undefined || c[field] === null) {
                errors.push(`${prefix}: missing required field "${field}"`)
            }
        }

        // Check duplicate IDs
        if (ids.has(c.id)) {
            errors.push(`${prefix}: duplicate id ${c.id}`)
        }
        ids.add(c.id)

        // Check options array
        if (Array.isArray(c.options)) {
            if (c.options.length !== 4) {
                errors.push(`${prefix}: options must have exactly 4 entries, got ${c.options.length}`)
            }
        } else {
            errors.push(`${prefix}: options must be an array`)
        }

        // Check answerIndex
        if (typeof c.answerIndex === 'number') {
            if (c.answerIndex < 0 || c.answerIndex > 3) {
                errors.push(`${prefix}: answerIndex must be 0-3, got ${c.answerIndex}`)
            }
        }

        // Check difficulty
        if (c.difficulty && !VALID_DIFFICULTIES.includes(c.difficulty)) {
            errors.push(`${prefix}: invalid difficulty "${c.difficulty}", expected one of: ${VALID_DIFFICULTIES.join(', ')}`)
        }

        // Check tags
        if (c.tags && !Array.isArray(c.tags)) {
            errors.push(`${prefix}: tags must be an array`)
        }

        // Check non-empty strings
        for (const field of ['title', 'code', 'explanation', 'language']) {
            if (typeof c[field] === 'string' && c[field].trim() === '') {
                errors.push(`${prefix}: "${field}" must not be empty`)
            }
        }
    }

    if (errors.length > 0) {
        console.error(`❌ Found ${errors.length} error(s):\n`)
        errors.forEach((e) => console.error(e))
        process.exit(1)
    }

    console.log(`✅ All ${challenges.length} challenges passed validation.`)
    console.log(`   Difficulties: ${challenges.reduce((acc, c) => { acc[c.difficulty] = (acc[c.difficulty] || 0) + 1; return acc }, {}).__proto__ ? '' : ''}`)

    const byDifficulty = {}
    for (const c of challenges) {
        byDifficulty[c.difficulty] = (byDifficulty[c.difficulty] || 0) + 1
    }
    for (const [d, count] of Object.entries(byDifficulty)) {
        console.log(`     ${d}: ${count}`)
    }
}

main().catch((err) => {
    console.error('Fatal error:', err)
    process.exit(1)
})
