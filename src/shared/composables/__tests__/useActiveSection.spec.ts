import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { useActiveSection } from '../useActiveSection'

// jsdom has no IntersectionObserver, so we fake one we can drive by hand.
type ObserverCallback = (entries: Array<{ target: Element; isIntersecting: boolean }>) => void
let fireIntersections: ObserverCallback = () => {}

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    fireIntersections = callback
  }
  observe() {}
  disconnect() {}
}

function section(id: string): Element {
  const element = document.createElement('section')
  element.id = id
  document.body.append(element)
  return element
}

describe('useActiveSection', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    document.body.innerHTML = ''
  })

  it('reports the highest section inside the reading band', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    const work = section('work')
    const experience = section('experience')

    let activeId: { value: string | null } = { value: null }
    mount(
      defineComponent({
        setup() {
          activeId = useActiveSection(['work', 'experience']).activeId
          return () => h('div')
        },
      }),
    )

    expect(activeId.value).toBeNull()

    fireIntersections([{ target: experience, isIntersecting: true }])
    expect(activeId.value).toBe('experience')

    fireIntersections([{ target: work, isIntersecting: true }])
    expect(activeId.value).toBe('work')

    fireIntersections([{ target: work, isIntersecting: false }])
    expect(activeId.value).toBe('experience')
  })
})
