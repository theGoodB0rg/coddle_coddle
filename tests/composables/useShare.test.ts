import { describe, it, expect } from 'vitest'
import { computed, ref } from 'vue'
import { useShare } from '@/composables/useShare'
import type { Challenge } from '@/utils/challengeBank'

describe('useShare', () => {
    const mockChallenge = {
        id: 1,
        title: 'Test Challenge',
        answerIndex: 2,
        language: 'javascript',
        code: 'console.log(1)',
        options: ['1', '2', '3', '4'],
        difficulty: 'easy',
        explanation: 'Basic test',
        tags: ['test']
    } as Challenge // Cast since we don't need all props for this test

    it('generates correct share text for win with streak', () => {
        const options = {
            dayKey: computed(() => '2026-02-17'), // Day 4 (Feb 17 is 3 days after Feb 14 start)
            status: computed(() => 'won' as const),
            attempts: computed(() => [0, 1, 2]), // Wrong, Wrong, Correct (index 2 is correct)
            maxAttempts: computed(() => 3),
            challenge: computed(() => mockChallenge),
            isCorrect: computed(() => true),
            streak: computed(() => 5)
        }

        const { shareText } = useShare(options)

        // Expected format:
        // ┌───────────────────────────┐
        // │       Coddle  #004        │
        // ├───────────────────────────┤
        // │        x   x   ✓          │
        // ├───────────────────────────┤
        // │        Streak: 5🔥        │
        // └───────────────────────────┘
        // coddle.dev

        // Let's verify structure without enforcing exact spaces if padding logic varies,
        // but the implementation has specific padding logic.
        // Header: "Coddle  #004" (length 12)
        // Box width: 12 + 4 = 16 chars content? No, logic was `headerText.length + 4`.
        // Wait. `headerText` = "Coddle  #004". Length 12.
        // `contentWidth` = 16.
        // Border: 16 dashes.
        // Line 1: `│  Coddle  #004  │` (2 spaces padding left/right)

        // Results: "x   x   ✓" (length 1 + 3 + 1 + 3 + 1 = 9)
        // 16 - 9 = 7 padding.
        // Left: floor(3.5) = 3. Right: 4.
        // `│   x   x   ✓    │`

        // Streak: "Streak: 5🔥"
        // Length: "Streak: 5".length (9) + "🔥".length (2) = 11.
        // 16 - 11 = 5 padding.
        // Left: 2. Right: 3.
        // `│  Streak: 5🔥   │`

        const expected = [
            '┌────────────────┐',
            '│  Coddle  #004  │',
            '├────────────────┤',
            '│   x   x   ✓    │', // 3 spaces left, 4 spaces right
            '├────────────────┤',
            '│  Streak: 5🔥   │', // 2 spaces left, 3 spaces right
            '└────────────────┘',
            'thegoodb0rg.github.io/coddle_coddle'
        ].join('\n')

        expect(shareText.value).toBe(expected)
    })

    it('generates correct share text for loss', () => {
        const options = {
            dayKey: computed(() => '2026-02-17'),
            status: computed(() => 'lost' as const),
            attempts: computed(() => [0, 1, 3]), // Wrong, Wrong, Wrong
            maxAttempts: computed(() => 3),
            challenge: computed(() => mockChallenge),
            isCorrect: computed(() => false),
            streak: computed(() => 0)
        }

        const { shareText } = useShare(options)

        // Header: "Coddle  #004" (12 chars). Width 16.
        // Results: "x   x   x" (9 chars). Padding 7. (3 left, 4 right).
        // Streak: "Streak: 0🔥" (11 chars). Padding 5. (2 left, 3 right).

        const expected = [
            '┌────────────────┐',
            '│  Coddle  #004  │',
            '├────────────────┤',
            '│   x   x   x    │',
            '├────────────────┤',
            '│  Streak: 0🔥   │',
            '└────────────────┘',
            'thegoodb0rg.github.io/coddle_coddle'
        ].join('\n')

        expect(shareText.value).toBe(expected)
    })
})
