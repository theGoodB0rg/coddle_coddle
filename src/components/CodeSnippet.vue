<script setup lang="ts">
defineProps<{
  code: string
  language: string
}>()

/**
 * Minimal syntax tokenizer for display only.
 * Handles JS/TS keywords, strings, numbers, comments, and punctuation.
 * Not a full parser — designed for short, readable snippets.
 */
function tokenize(code: string): Array<{ type: string; value: string }> {
  const tokens: Array<{ type: string; value: string }> = []

  const patterns: Array<[string, RegExp]> = [
    ['comment', /^\/\/[^\n]*/],
    ['comment', /^\/\*[\s\S]*?\*\//],
    ['string', /^"(?:[^"\\]|\\.)*"/],
    ['string', /^'(?:[^'\\]|\\.)*'/],
    ['string', /^`(?:[^`\\]|\\.)*`/],
    ['keyword', /^(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|typeof|instanceof|void|delete|throw|try|catch|finally|class|extends|import|export|default|from|async|await|yield|of|in)\b/],
    ['boolean', /^(?:true|false|null|undefined|NaN|Infinity)\b/],
    ['number', /^(?:0[xX][0-9a-fA-F]+|0[oO][0-7]+|0[bB][01]+|\d+\.?\d*(?:[eE][+-]?\d+)?)/],
    ['method', /^(?:console\.(?:log|warn|error|info)|Math\.(?:abs|floor|ceil|round|max|min|random|sqrt|pow)|Object\.(?:keys|values|entries|assign|freeze|create|getOwnPropertySymbols)|Array\.(?:isArray|from|of)|Number\.(?:isNaN|isFinite|parseInt|parseFloat)|JSON\.(?:stringify|parse)|parseInt|parseFloat|String|Boolean|Symbol|Promise\.(?:resolve|reject|all|race))\b/],
    ['function', /^[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()/],
    ['property', /^(?:\.[a-zA-Z_$][a-zA-Z0-9_$]*)/],
    ['identifier', /^[a-zA-Z_$][a-zA-Z0-9_$]*/],
    ['operator', /^(?:=>|===|!==|==|!=|<=|>=|\?\?|\?\.|\.{3}|&&|\|\||[+\-*/%=<>!&|^~?:])/],
    ['punctuation', /^[{}()\[\];,.]/],
    ['whitespace', /^\s+/]
  ]

  let remaining = code
  while (remaining.length > 0) {
    let matched = false
    for (const [type, regex] of patterns) {
      const match = remaining.match(regex)
      if (match) {
        tokens.push({ type, value: match[0] })
        remaining = remaining.slice(match[0].length)
        matched = true
        break
      }
    }
    if (!matched) {
      tokens.push({ type: 'plain', value: remaining[0] })
      remaining = remaining.slice(1)
    }
  }

  return tokens
}

function getTokenClass(type: string): string {
  const classMap: Record<string, string> = {
    keyword: 'token-keyword',
    string: 'token-string',
    number: 'token-number',
    boolean: 'token-boolean',
    comment: 'token-comment',
    method: 'token-method',
    function: 'token-function',
    property: 'token-property',
    operator: 'token-operator',
    punctuation: 'token-punctuation',
    identifier: 'token-identifier',
    whitespace: '',
    plain: ''
  }
  return classMap[type] ?? ''
}
</script>

<template>
  <div class="code-snippet-wrap">
    <div class="code-snippet-header">
      <span class="code-snippet-dots">
        <span class="dot dot-red" />
        <span class="dot dot-yellow" />
        <span class="dot dot-green" />
      </span>
      <span class="code-snippet-lang">{{ language }}</span>
    </div>
    <pre class="code-snippet-body"><code><template
        v-for="(token, i) in tokenize(code)"
        :key="i"
      ><span
          v-if="token.type === 'whitespace'"
          v-text="token.value"
        /><span
          v-else
          :class="getTokenClass(token.type)"
          v-text="token.value"
        /></template></code></pre>
  </div>
</template>

<style scoped>
.code-snippet-wrap {
  @apply w-full overflow-hidden rounded-xl border border-slate-700/60;
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%);
  backdrop-filter: blur(12px);
  box-shadow:
    0 0 0 1px rgba(56, 189, 248, 0.06),
    0 8px 32px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.code-snippet-header {
  @apply flex items-center gap-3 border-b border-slate-700/40 px-3.5 py-2 sm:px-4 sm:py-2.5;
}

.code-snippet-dots {
  @apply flex items-center gap-1.5;
}

.dot {
  @apply h-3 w-3 rounded-full;
}

.dot-red {
  background: #ef4444;
}

.dot-yellow {
  background: #eab308;
}

.dot-green {
  background: #22c55e;
}

.code-snippet-lang {
  @apply ml-auto text-[11px] font-medium uppercase tracking-widest text-slate-500;
}

.code-snippet-body {
  @apply overflow-x-auto px-4 py-3.5 text-[13px] leading-relaxed sm:px-5 sm:py-4 sm:text-base sm:leading-loose;
  font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
  tab-size: 2;
  min-height: 3.5rem;
}

.code-snippet-body code {
  @apply whitespace-pre;
}

/* Syntax tokens */
:deep(.token-keyword) {
  color: #c084fc; /* purple-400 */
  font-weight: 600;
}

:deep(.token-string) {
  color: #34d399; /* emerald-400 */
}

:deep(.token-number) {
  color: #fb923c; /* orange-400 */
}

:deep(.token-boolean) {
  color: #fb923c; /* orange-400 */
  font-style: italic;
}

:deep(.token-comment) {
  color: #64748b; /* slate-500 */
  font-style: italic;
}

:deep(.token-method) {
  color: #60a5fa; /* blue-400 */
}

:deep(.token-function) {
  color: #60a5fa; /* blue-400 */
}

:deep(.token-property) {
  color: #38bdf8; /* sky-400 */
}

:deep(.token-operator) {
  color: #94a3b8; /* slate-400 */
}

:deep(.token-punctuation) {
  color: #64748b; /* slate-500 */
}

:deep(.token-identifier) {
  color: #e2e8f0; /* slate-200 */
}
</style>
