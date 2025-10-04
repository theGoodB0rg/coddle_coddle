import type { Ref } from 'vue'

export {}

declare module '#imports' {
  export function useState<T>(key: string, init?: () => T): Ref<T>
}
