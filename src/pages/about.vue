<script setup lang="ts">
import { useHead, useRuntimeConfig } from 'nuxt/app'
import { buildSeoHead, createGameJsonLd } from '@/utils/seo'

const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl ?? 'https://coddle.dev').replace(/\/+$/, '')

useHead(
  buildSeoHead({
    title: 'How to Play Coddle',
    description:
      'Learn how to play Coddle, the daily coding word puzzle for developers who love programming vocabulary.',
    path: '/about',
    siteUrl,
    structuredData: createGameJsonLd({
      name: 'Coddle – How to Play',
      description:
        'How to play Coddle, the daily coding word puzzle for developers who love programming vocabulary.',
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
      Coddle is a daily puzzle where you guess the hidden
      <strong>5-letter programming term</strong> in six tries. Every puzzle rolls out at
      <strong>00:00 UTC</strong> and is the same for every player around the world.
    </p>

    <h2>The Rules</h2>
    <ol>
      <li>Enter any valid 5-letter coding term and press Enter.</li>
      <li>Letters flip to reveal hints after each guess.</li>
      <li>
        Use the colored feedback to narrow down the solution:
        <ul>
          <li><span class="text-emerald-400">Green</span> letters are in the correct spot.</li>
          <li>
            <span class="text-amber-300">Amber</span> letters exist in the word but in a different
            position.
          </li>
          <li><span class="text-slate-500">Gray</span> letters are not in today&rsquo;s word.</li>
        </ul>
      </li>
      <li>You win by solving the puzzle within six guesses.</li>
    </ol>

    <h2>Tips for Daily Success</h2>
    <ul>
      <li>
        Start with common programming letters like <em>S</em>, <em>T</em>, <em>A</em>, and
        <em>R</em>.
      </li>
      <li>Think in categories: languages, frameworks, CS concepts, dev tools, and actions.</li>
      <li>Pay attention to repeated letters&mdash;they can appear more than once.</li>
      <li>Use Hard Mode from the settings panel (coming in v1.5) for a tougher challenge.</li>
    </ul>

    <h2>Sharing Etiquette</h2>
    <p>
      After you win (or lose!) tap the <strong>Share</strong> button to copy an emoji grid with your
      result. It includes a link to
      <a href="https://coddle.dev" class="text-emerald-400">coddle.dev</a> so fellow developers can
      play along. Share your score on Twitter, Mastodon, Threads, or wherever your community hangs
      out.
    </p>

    <h2>Accessibility &amp; Support</h2>
    <p>
      Coddle ships with dark mode by default and supports keyboard + touch input. High contrast and
      audio cues are planned for the v1.5 accessibility push. If you spot an issue, open an issue on
      GitHub or email us via the contact link in the footer.
    </p>

    <p class="mt-8 text-sm text-slate-500">
      Best of luck! Come back tomorrow for a fresh coding term.
    </p>
  </div>
</template>
