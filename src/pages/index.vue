<script setup lang="ts">
import { useHead, useRuntimeConfig, useState } from 'nuxt/app'
import { computed, ref, watch } from 'vue'
import { useChallenge } from '@/composables/useChallenge'
import { useShare } from '@/composables/useShare'
import { useStats } from '@/composables/useStats'
import { buildSeoHead, createGameJsonLd, createWebSiteJsonLd } from '@/utils/seo'

const game = useChallenge()
const stats = useStats()

const helpModalOpen = useState<boolean>('coddle:ui:help', () => false)
const winModalOpen = ref(false)
const loseModalOpen = ref(false)

const dayKey = computed(() => game.state.value.dayKey)
const maxAttempts = computed(() => game.state.value.maxAttempts)

const share = useShare({
  dayKey,
  status: game.status,
  attempts: game.attempts,
  maxAttempts,
  challenge: game.currentChallenge,
  isCorrect: game.isCorrect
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

const gameDisabled = computed(() => game.status.value !== 'playing')

const attemptResults = computed(() => {
  const correctIdx = game.currentChallenge.value.answerIndex
  return game.attempts.value.map((idx) =>
    idx === correctIdx ? 'correct' as const : 'wrong' as const
  )
})

const shareDisabled = computed(
  () => game.status.value === 'playing' || share.pending.value
)

const shareMessage = computed(() => {
  if (!shareDisabled.value) return undefined
  if (share.pending.value) return 'Preparing your share text…'
  return share.disabledReason.value ?? 'Complete the challenge to share.'
})

const statsItems = computed(() => [
  { label: 'Challenges', value: stats.stats.value.gamesPlayed },
  { label: 'Win Rate', value: `${stats.winRate.value}%` },
  { label: 'Streak', value: stats.stats.value.currentStreak },
  { label: 'Best Streak', value: stats.stats.value.maxStreak }
])

const handleOptionSelect = (index: number) => {
  game.selectOption(index)
  share.resetStatus()
}

const triggerShare = () => {
  void share.share()
}

watch(
  () => game.status.value,
  (status, previous) => {
    if (status === previous) return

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
  <div class="flex flex-col gap-8">
    <!-- Header -->
    <section class="text-center">
      <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">
        What does this code output?
      </h1>
      <p class="mt-2 text-sm text-slate-400">
        Daily challenge #{{ share.dayNumber.value }} · Fresh puzzle at 00:00 UTC
      </p>
    </section>

    <!-- Code Snippet -->
    <section class="flex justify-center">
      <div class="w-full max-w-2xl">
        <CodeSnippet
          :code="game.currentChallenge.value.code"
          :language="game.currentChallenge.value.language"
        />
      </div>
    </section>

    <!-- Attempt Tracker -->
    <section class="flex justify-center">
      <AttemptTracker
        :max-attempts="game.state.value.maxAttempts"
        :used-attempts="game.attempts.value.length"
        :results="attemptResults"
      />
    </section>

    <!-- Option Grid -->
    <section class="flex justify-center">
      <div class="w-full max-w-2xl">
        <OptionGrid
          :options="game.currentChallenge.value.options"
          :attempts="game.attempts.value"
          :correct-index="game.isRevealed.value ? game.currentChallenge.value.answerIndex : null"
          :disabled="gameDisabled"
          @select="handleOptionSelect"
        />
      </div>
    </section>

    <!-- Explanation (shown after completion) -->
    <section v-if="game.isRevealed.value" class="flex justify-center">
      <div class="w-full max-w-2xl">
        <Explanation
          :explanation="game.currentChallenge.value.explanation"
          :correct-answer="game.currentChallenge.value.options[game.currentChallenge.value.answerIndex]"
          :title="game.currentChallenge.value.title"
          :is-correct="game.isCorrect.value"
        />
      </div>
    </section>

    <!-- Share -->
    <section v-if="game.isRevealed.value" class="flex flex-col items-center gap-3 text-center">
      <p class="text-xs uppercase tracking-widest text-slate-500">Share this challenge</p>
      <ShareButton
        :status="share.shareStatus.value"
        :pending="share.pending.value"
        :disabled="shareDisabled"
        :message="shareMessage"
        @share="triggerShare"
      />
    </section>

    <!-- Stats -->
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

    <!-- Help Modal -->
    <Modal v-model="helpModalOpen" title="How to play">
      <p class="mb-3">
        Each day you get a short code snippet. Your job: <strong>guess what it outputs</strong>.
      </p>
      <ul class="space-y-2 text-sm text-slate-300">
        <li>🎯 Pick from 4 possible answers</li>
        <li>💡 You get 3 attempts per challenge</li>
        <li>✅ Correct answers reveal the explanation</li>
        <li>❌ Wrong answers consume an attempt</li>
        <li>🔁 New challenge drops daily at 00:00 UTC</li>
      </ul>
      <template #footer>
        <button
          type="button"
          class="rounded-full border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-400"
          @click="helpModalOpen = false"
        >
          Got it
        </button>
      </template>
    </Modal>

    <!-- Win Modal -->
    <Modal v-model="winModalOpen" title="Nailed it! 🎯">
      <p class="text-sm text-slate-300">
        You got today&rsquo;s challenge right. Come back tomorrow for a new one.
      </p>
      <template #footer>
        <ShareButton
          :status="share.shareStatus.value"
          :pending="share.pending.value"
          :disabled="shareDisabled"
          :message="shareMessage"
          @share="triggerShare"
        />
      </template>
    </Modal>

    <!-- Lose Modal -->
    <Modal v-model="loseModalOpen" title="Not this time">
      <p class="text-sm text-slate-300">
        The answer was
        <code class="rounded bg-slate-800/60 px-1.5 py-0.5 text-emerald-300">
          {{ game.currentChallenge.value.options[game.currentChallenge.value.answerIndex] }}
        </code>.
        Better luck tomorrow!
      </p>
      <template #footer>
        <ShareButton
          :status="share.shareStatus.value"
          :pending="share.pending.value"
          :disabled="shareDisabled"
          :message="shareMessage"
          @share="triggerShare"
        />
      </template>
    </Modal>
  </div>
</template>
