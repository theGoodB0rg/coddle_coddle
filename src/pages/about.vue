<script setup lang="ts">
import { useHead, useRuntimeConfig } from 'nuxt/app'
import { buildSeoHead, createGameJsonLd } from '@/utils/seo'

const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl ?? 'https://thegoodb0rg.github.io/coddle_coddle').replace(/\/+$/, '')

useHead(
  buildSeoHead({
    title: 'How to Play Coddle',
    description:
      'Learn how to play Coddle — the daily coding challenge where you guess what code outputs.',
    path: '/about',
    siteUrl,
    structuredData: createGameJsonLd({
      name: 'Coddle – How to Play',
      description:
        'How to play Coddle, the daily coding challenge for developers.',
      url: `${siteUrl}/about`,
      image: `${siteUrl}/social-card.png`
    })
  })
)
</script>

<template>
  <div class="about-content">
    <h1>How to Play</h1>
    <p>
      Coddle is a daily challenge where you <strong>guess what a code snippet outputs</strong>.
      Every puzzle drops at <strong>00:00 UTC</strong> and is the same for every developer around
      the world.
    </p>

    <h2>The Rules</h2>
    <ol>
      <li>Read the code snippet carefully.</li>
      <li>
        Pick your answer from <strong>4 options</strong> — you think you know what it outputs?
        Prove it.
      </li>
      <li>
        You get <strong>3 attempts</strong> per challenge:
        <ul>
          <li><span class="text-emerald-400">✅ Correct</span> — you win, and the explanation is revealed.</li>
          <li><span class="text-red-400">❌ Wrong</span> — an attempt is consumed. Try again.</li>
          <li>All 3 wrong? The correct answer and explanation are shown.</li>
        </ul>
      </li>
      <li>Share your result to challenge friends and spark debate.</li>
    </ol>

    <h2>Why This Is Fun</h2>
    <ul>
      <li>Every challenge has a <strong>"wait, really?!"</strong> moment — learn something new daily.</li>
      <li>Topics range from type coercion to closures, parsing quirks to operator gotchas.</li>
      <li>Short enough for a coffee break, deep enough to spark debate on Dev Twitter.</li>
    </ul>

    <h2>Example</h2>
    <div class="example-card">
      <p class="example-label">What does this output?</p>
      <pre class="example-code"><code>console.log(typeof null)</code></pre>
      <div class="example-grid">
        <div class="example-option">A: "null"</div>
        <div class="example-option example-correct">B: "object" ✅</div>
        <div class="example-option">C: "undefined"</div>
        <div class="example-option">D: TypeError</div>
      </div>
      <p class="example-til">
        <span class="til-badge">TIL</span> typeof null returns "object" — a bug from JS's first
        implementation that was never fixed.
      </p>
    </div>

    <h2>Sharing Etiquette</h2>
    <p>
      After completing a challenge, tap <strong>Share</strong> to copy your result. It includes a
      link to
      <a href="https://thegoodb0rg.github.io/coddle_coddle">coddle.dev</a> so fellow developers can
      play along. No spoilers — the share text only shows whether you got it right and how many
      tries it took.
    </p>

    <h2>Accessibility</h2>
    <p>
      Coddle ships with dark mode by default, full keyboard navigation for the option grid, and
      screen-reader labels on all interactive elements.
    </p>

    <p class="about-cta">
      Think you know your language quirks? Prove it — one challenge per day.
    </p>
  </div>
</template>

<style scoped>
.about-content {
  @apply mx-auto max-w-3xl;
}

.about-content h1 {
  @apply mb-4 text-2xl font-bold tracking-tight text-slate-100 sm:mb-6 sm:text-3xl;
}

.about-content h2 {
  @apply mb-3 mt-8 text-lg font-semibold text-slate-200 sm:mt-10 sm:text-xl;
}

.about-content p {
  @apply mb-4 text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed;
}

.about-content ol,
.about-content ul {
  @apply mb-4 space-y-2.5 pl-5 text-base leading-relaxed text-slate-300 sm:space-y-3 sm:pl-6 sm:text-lg;
}

.about-content ol {
  @apply list-decimal;
}

.about-content ul {
  @apply list-disc;
}

.about-content li ul {
  @apply mt-2 mb-0;
}

.about-content strong {
  @apply font-semibold text-slate-100;
}

.about-content a {
  @apply font-medium text-emerald-400 underline underline-offset-2 transition hover:text-emerald-300;
}

/* Example card */
.example-card {
  @apply my-6 rounded-xl border border-slate-700/40 bg-slate-900/60 p-4 sm:my-8 sm:p-5;
}

.example-label {
  @apply mb-3 text-sm text-slate-400 sm:text-base;
}

.example-code {
  @apply mb-4 overflow-x-auto rounded-lg bg-slate-950/80 px-4 py-3 text-sm sm:text-base;
}

.example-code code {
  @apply text-emerald-300;
  font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
}

.example-grid {
  @apply grid grid-cols-2 gap-2 text-sm sm:text-base;
}

.example-option {
  @apply rounded-lg border border-slate-700/40 bg-slate-900/40 px-3 py-2.5 text-slate-400;
}

.example-correct {
  @apply border-emerald-500/40 bg-emerald-500/10 text-emerald-300;
}

.example-til {
  @apply mt-3 text-xs leading-relaxed text-slate-500 sm:text-sm;
}

.til-badge {
  @apply mr-1.5 inline-block rounded bg-brand/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brand sm:text-xs;
}

.about-cta {
  @apply mt-8 text-sm text-slate-500 sm:mt-10;
}
</style>
