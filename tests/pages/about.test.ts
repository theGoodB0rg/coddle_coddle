import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('nuxt/app', () => ({
  useHead: vi.fn(),
  useRuntimeConfig: () => ({
    public: {
      siteUrl: 'https://coddle.dev'
    }
  })
}))

import AboutPage from '@/pages/about.vue'

describe('about page smoke test', () => {
  it('renders the how to play copy without crashing', () => {
    const wrapper = mount(AboutPage, {
      global: {
        stubs: {
          NuxtLink: {
            template: '<a><slot /></a>'
          }
        }
      }
    })

    expect(wrapper.text()).toContain('How to Play')
    expect(wrapper.text()).toContain('Sharing Etiquette')
  })
})
