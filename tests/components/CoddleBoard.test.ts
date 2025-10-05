import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CoddleBoard from '@/components/CoddleBoard.vue'

describe('CoddleBoard', () => {
  it('renders active tiles for the current in-progress guess', () => {
    const wrapper = mount(CoddleBoard, {
      props: {
        guesses: [],
        evaluations: [],
        currentGuess: 'DEV',
        rows: 6,
        columns: 5
      }
    })

    const tiles = wrapper.findAll('[role="gridcell"]')

    expect(tiles).toHaveLength(30)
    const firstRow = tiles.slice(0, 5)

    expect(firstRow[0].text()).toBe('D')
    expect(firstRow[1].text()).toBe('E')
    expect(firstRow[2].text()).toBe('V')
    expect(firstRow[0].attributes('data-state')).toBe('active')
    expect(firstRow[1].attributes('data-state')).toBe('active')
    expect(firstRow[2].attributes('data-state')).toBe('active')
    expect(firstRow[3].attributes('data-state')).toBe('empty')
    expect(firstRow[4].attributes('data-state')).toBe('empty')
  })

  it('applies evaluation states and celebration animation for the last winning guess', () => {
    const wrapper = mount(CoddleBoard, {
      props: {
        guesses: ['STACK'],
        evaluations: [[
          'correct',
          'present',
          'absent',
          'absent',
          'present'
        ]],
        currentGuess: '',
        status: 'won',
        lastSubmittedGuess: 'STACK'
      }
    })

    const firstRow = wrapper.findAll('[role="gridcell"]').slice(0, 5)

    expect(firstRow.map((tile) => tile.attributes('data-state'))).toEqual([
      'correct',
      'present',
      'absent',
      'absent',
      'present'
    ])

    firstRow.forEach((tile) => {
      expect(tile.attributes('data-animation')).toBe('celebrate')
    })
  })

  it('animates the current row when a submission error occurs', () => {
    const wrapper = mount(CoddleBoard, {
      props: {
        guesses: [],
        evaluations: [],
        currentGuess: 'DATA',
        submissionError: 'not-in-word-list',
        status: 'playing'
      }
    })

    const firstRow = wrapper.findAll('[role="gridcell"]').slice(0, 5)

    firstRow.slice(0, 4).forEach((tile) => {
      expect(tile.attributes('data-state')).toBe('active')
      expect(tile.attributes('data-animation')).toBe('invalid')
    })

    expect(firstRow[4].attributes('data-state')).toBe('empty')
    expect(firstRow[4].attributes('data-animation')).toBe('invalid')
  })
})
