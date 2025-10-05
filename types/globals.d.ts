import type { Ref } from 'vue'

export {}

declare module '#imports' {
  export function useState<T>(key: string, init?: () => T): Ref<T>
  export function useHead(input: Record<string, unknown>): void
  export function useRuntimeConfig(): {
    public: Record<string, unknown>
    [key: string]: unknown
  }
}
