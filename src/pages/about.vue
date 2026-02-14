<script setup lang="ts">
import { useHead, useRuntimeConfig } from 'nuxt/app'
import { buildSeoHead, createGameJsonLd } from '@/utils/seo'

const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl ?? 'https://coddle.dev').replace(/\/+$/, '')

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
  <div class="prose prose-invert mx-auto max-w-3xl text-slate-300">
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
    <div class="not-prose my-6 rounded-xl border border-slate-700/40 bg-slate-900/60 p-5">
      <p class="mb-3 text-sm text-slate-400">What does this output?</p>
      <pre class="mb-4 rounded-lg bg-slate-950/80 px-4 py-3 text-sm"><code class="text-emerald-300">console.log(typeof null)</code></pre>
      <div class="grid grid-cols-2 gap-2 text-sm">
        <div class="rounded-lg border border-slate-700/40 bg-slate-900/40 px-3 py-2 text-slate-400">A: "null"</div>
        <div class="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-emerald-300">B: "object" ✅</div>
        <div class="rounded-lg border border-slate-700/40 bg-slate-900/40 px-3 py-2 text-slate-400">C: "undefined"</div>
        <div class="rounded-lg border border-slate-700/40 bg-slate-900/40 px-3 py-2 text-slate-400">D: TypeError</div>
      </div>
      <p class="mt-3 text-xs text-slate-500">
        <span class="text-brand">TIL</span> typeof null returns "object" — a bug from JS's first
        implementation that was never fixed.
      </p>
    </div>

    <h2>Sharing Etiquette</h2>
    <p>
      After completing a challenge, tap <strong>Share</strong> to copy your result. It includes a
      link to
      <a href="https://coddle.dev" class="text-emerald-400">coddle.dev</a> so fellow developers can
      play along. No spoilers — the share text only shows whether you got it right and how many
      tries it took.
    </p>

    <h2>Accessibility</h2>
    <p>
      Coddle ships with dark mode by default, full keyboard navigation for the option grid, and
      screen-reader labels on all interactive elements.
    </p>

    <p class="mt-8 text-sm text-slate-500">
      Think you know your language quirks? Prove it — one challenge per day.
    </p>
  </div>
</template>
