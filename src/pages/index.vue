<script setup lang="ts">
import { useHead, useRuntimeConfig, useState } from 'nuxt/app'
import { computed, ref, watch } from 'vue'
import { useGame } from '@/composables/useGame'
import { useShare } from '@/composables/useShare'
import { useStats } from '@/composables/useStats'
import { buildSeoHead, createGameJsonLd, createWebSiteJsonLd } from '@/utils/seo'

const game = useGame()
const stats = useStats()

const helpModalOpen = useState<boolean>('coddle:ui:help', () => false)
const winModalOpen = ref(false)
const loseModalOpen = ref(false)

const dayKey = computed(() => game.state.value.dayKey)
const maxGuesses = computed(() => game.state.value.maxGuesses)
const maxLetters = computed(() => game.state.value.maxLetters)

const share = useShare({
  dayKey,
  status: game.status,
  evaluations: game.evaluations,
  guesses: game.guesses,
  maxGuesses,
  solution: game.solution
})

const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl ?? 'https://coddle.dev').replace(/\/+$/, '')

useHead(
  buildSeoHead({
    path: '/',
    siteUrl,
    structuredData: [
      createGameJsonLd({
        url: siteUrl,
        image: `${siteUrl}/social-card.png`
      }),
      createWebSiteJsonLd({
        url: siteUrl,
        image: `${siteUrl}/social-card.png`
      })
    ]
  })
)

const keyboardDisabled = computed(() => game.status.value !== 'playing')

const submissionMessage = computed(() => {
  switch (game.submissionError.value) {
    case 'not-enough-letters':
      return 'Add more letters to complete your guess.'
    case 'not-in-word-list':
      return 'That word is not on the Coddle list.'
    case 'already-complete':
      return 'Puzzle already complete. Come back tomorrow!'
    default:
      return ''
  }
})

const shareDisabled = computed(
  () => game.status.value === 'playing' || !share.isReady.value || share.pending.value
)

const shareMessage = computed(() => {
  if (!shareDisabled.value) {
    return undefined
  }

  if (share.pending.value) {
    return 'Preparing your share text…'
  }

  return share.disabledReason.value ?? 'Share unlocks after the first guess.'
})

const statsItems = computed(() => [
  { label: 'Games Played', value: stats.stats.value.gamesPlayed },
  { label: 'Win Rate', value: `${stats.winRate.value}%` },
  { label: 'Current Streak', value: stats.stats.value.currentStreak },
  { label: 'Max Streak', value: stats.stats.value.maxStreak }
])

const solutionWord = computed(() => game.solution.value.word)

const handleKeyPress = (key: string) => {
  if (keyboardDisabled.value && key !== 'ENTER') {
    return
  }

  if (key === 'ENTER') {
    const submitted = game.submitGuess()
    if (submitted) {
      share.resetStatus()
    }
    return
  }

  if (key === 'BACK') {
    game.removeLetter()
    share.resetStatus()
    return
  }

  game.inputLetter(key)
  share.resetStatus()
}

const triggerShare = () => {
  void share.share()
}

watch(
  () => game.status.value,
  (status, previous) => {
    if (status === previous) {
      return
    }

    if (status === 'won' || status === 'lost') {
      stats.recordResult(dayKey.value, status)
      if (status === 'won') {
        winModalOpen.value = true
      } else {
        loseModalOpen.value = true
      }
    }

    if (status === 'playing') {
      winModalOpen.value = false
      loseModalOpen.value = false
    }
  }
)

watch(
  () => game.state.value.dayKey,
  () => {
    winModalOpen.value = false
    loseModalOpen.value = false
    share.resetStatus()
  }
)
</script>

<template>
  <div class="flex flex-col gap-10">
    <section class="text-center">
      <h1 class="text-3xl font-bold tracking-tight">Guess the 5-letter coding term in 6 tries</h1>
      <p class="mt-2 text-sm text-slate-400">
        Daily puzzles for developers. Fresh word drops at 00:00 UTC.
      </p>
    </section>

    <section class="flex flex-col items-center gap-6">
      <CoddleBoard
        :rows="maxGuesses.value"
        :columns="maxLetters.value"
        :guesses="game.guesses.value"
        :evaluations="game.evaluations.value"
        :current-guess="game.currentGuess.value"
        :submission-error="game.submissionError.value"
        :status="game.status.value"
        :last-submitted-guess="game.lastSubmittedGuess.value"
      />

      <p v-if="submissionMessage" class="text-sm font-medium text-amber-400" role="status">
        {{ submissionMessage }}
      </p>

      <Keyboard
        :hints="game.keyboardHints.value"
        :disabled="keyboardDisabled.value"
        @press="handleKeyPress"
      />
    </section>

    <section class="flex flex-col items-center gap-3 text-center">
      <p class="text-xs uppercase tracking-widest text-slate-500">Share your result</p>
      <ShareButton
        :status="share.shareStatus.value"
        :pending="share.pending.value"
        :disabled="shareDisabled.value"
        :message="shareMessage.value"
        @share="triggerShare"
      />
    </section>

    <section
      class="grid grid-cols-2 gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:grid-cols-4"
    >
      <div
        v-for="item in statsItems"
        :key="item.label"
        class="rounded-lg bg-slate-900/60 p-3 text-center shadow-inner shadow-black/20"
      >
        <p class="text-lg font-semibold text-slate-100">{{ item.value }}</p>
        <p class="text-[11px] uppercase tracking-wide text-slate-500">{{ item.label }}</p>
      </div>
    </section>

    <Modal v-model="helpModalOpen" title="How to play">
      <p class="mb-3">
        Guess the hidden 5-letter programming term in six tries. Each guess must be a valid
        coding-related word. Press Enter to submit.
      </p>
      <ul class="space-y-2 text-sm text-slate-300">
        <li>🟩 Green tiles show letters in the correct spot.</li>
        <li>🟨 Amber tiles show letters present but in a different spot.</li>
        <li>⬛ Gray tiles mean the letter is not in today&rsquo;s word.</li>
      </ul>
      <template #footer>
        <button
          type="button"
          class="rounded-full border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-400"
          @click="helpModalOpen = false"
        >
          Close
        </button>
      </template>
    </Modal>

    <Modal v-model="winModalOpen" title="You win!">
      <p class="text-sm text-slate-300">
        Nicely done&mdash;come back tomorrow for a new coding term.
      </p>
      <template #footer>
        <ShareButton
          :status="share.shareStatus.value"
          :pending="share.pending.value"
          :disabled="shareDisabled.value"
          :message="shareMessage.value"
          @share="triggerShare"
        />
      </template>
    </Modal>

    <Modal v-model="loseModalOpen" title="Better luck next time">
      <p class="text-sm text-slate-300">
        Today&rsquo;s word was <strong>{{ solutionWord }}</strong
        >. Give it another shot tomorrow!
      </p>
      <template #footer>
        <ShareButton
          :status="share.shareStatus.value"
          :pending="share.pending.value"
          :disabled="shareDisabled.value"
          :message="shareMessage.value"
          @share="triggerShare"
        />
      </template>
    </Modal>
  </div>
</template>
