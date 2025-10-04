import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const currentDir = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    alias: {
      '@': resolve(currentDir, 'src'),
      '~': resolve(currentDir, 'src')
    }
  }
})
