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
  isCorrect: game.isCorrect,
  streak: computed(() => stats.stats.value.currentStreak)
})

const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl ?? 'https://thegoodb0rg.github.io/coddle_coddle').replace(/\/+$/, '')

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
  <div class="flex flex-col gap-6 sm:gap-8">
    <!-- Header -->
    <section class="text-center">
      <h1 class="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
        What does this code output?
      </h1>
      <p class="mt-1.5 text-xs text-slate-400 sm:mt-2 sm:text-sm">
        Daily challenge #{{ share.dayNumber.value }} · Fresh puzzle at 00:00 UTC
      </p>
    </section>

    <!-- Code Snippet -->
    <section>
      <CodeSnippet
        :code="game.currentChallenge.value.code"
        :language="game.currentChallenge.value.language"
      />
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
    <section>
      <OptionGrid
        :options="game.currentChallenge.value.options"
        :attempts="game.attempts.value"
        :correct-index="game.isRevealed.value ? game.currentChallenge.value.answerIndex : null"
        :disabled="gameDisabled"
        @select="handleOptionSelect"
      />
    </section>

    <!-- Explanation (shown after completion) -->
    <section v-if="game.isRevealed.value">
      <Explanation
        :explanation="game.currentChallenge.value.explanation"
        :correct-answer="game.currentChallenge.value.options[game.currentChallenge.value.answerIndex]"
        :title="game.currentChallenge.value.title"
        :is-correct="game.isCorrect.value"
      />
    </section>

    <!-- Share -->
    <section v-if="game.isRevealed.value" class="flex flex-col items-center gap-3 text-center">
      <p class="text-[10px] uppercase tracking-widest text-slate-500 sm:text-xs">Share this challenge</p>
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
      class="grid grid-cols-4 gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-3 sm:gap-4 sm:rounded-2xl sm:p-4"
    >
      <div
        v-for="item in statsItems"
        :key="item.label"
        class="rounded-lg bg-slate-900/60 px-2 py-2.5 text-center shadow-inner shadow-black/20 sm:p-3"
      >
        <p class="text-base font-semibold text-slate-100 sm:text-lg">{{ item.value }}</p>
        <p class="text-[9px] uppercase tracking-wide text-slate-500 sm:text-[11px]">{{ item.label }}</p>
      </div>
    </section>

    <!-- Help Modal -->
    <Modal v-model="helpModalOpen" title="How to play">
      <p class="mb-3 text-sm leading-relaxed sm:text-base">
        Each day you get a short code snippet. Your job: <strong>guess what it outputs</strong>.
      </p>
      <ul class="space-y-2.5 text-sm text-slate-300 sm:text-base">
        <li>🎯 Pick from 4 possible answers</li>
        <li>💡 You get 3 attempts per challenge</li>
        <li>✅ Correct answers reveal the explanation</li>
        <li>❌ Wrong answers consume an attempt</li>
        <li>🔁 New challenge drops daily at 00:00 UTC</li>
      </ul>
      <template #footer>
        <button
          type="button"
          class="rounded-full border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-400"
          @click="helpModalOpen = false"
        >
          Got it
        </button>
      </template>
    </Modal>

    <!-- Win Modal -->
    <Modal v-model="winModalOpen" title="Nailed it! 🎯">
      <p class="text-sm leading-relaxed text-slate-300 sm:text-base">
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
      <p class="text-sm leading-relaxed text-slate-300 sm:text-base">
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
