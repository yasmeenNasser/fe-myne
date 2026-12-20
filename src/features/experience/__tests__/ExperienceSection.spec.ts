import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ExperienceSection from '../ExperienceSection.vue'
import { experiences } from '../data/experience'

describe('ExperienceSection', () => {
  it('is the #experience nav target with its eyebrow and two-line heading', () => {
    const wrapper = mount(ExperienceSection)

    expect(wrapper.find('section#experience').exists()).toBe(true)
    expect(wrapper.text()).toContain('02 · Experience')
    expect(wrapper.find('h2').text()).toContain('Designer who learned to code.')
    expect(wrapper.find('h2').text()).toContain('Developer learning AI.')
  })

  it('shows one timeline entry per role, not per company, newest first', () => {
    const wrapper = mount(ExperienceSection)
    const titles = wrapper.findAll('.experience-item__title').map((title) => title.text())
    const roleCount = experiences.reduce((count, experience) => count + experience.roles.length, 0)

    expect(titles).toHaveLength(roleCount)
    expect(titles).toEqual([
      'Frontend Developer',
      'Frontend Developer',
      'Creative Multimedia Designer',
      'Software Engineer Intern',
    ])
  })

  it('marks only the current role, with "now" and the work mode in the company line', () => {
    const wrapper = mount(ExperienceSection)
    const current = wrapper.findAll('.experience-item.is-current')

    expect(current).toHaveLength(1)
    expect(current[0]?.text()).toContain('May 2026 — now')
    expect(current[0]?.find('.experience-item__company').text()).toBe('Experian · Hybrid')
  })

  it('joins a role’s highlights into one paragraph', () => {
    const wrapper = mount(ExperienceSection)
    const items = wrapper.findAll('.experience-item')
    const intern = items[items.length - 1] // the oldest role is last

    expect(intern?.findAll('.experience-item__summary')).toHaveLength(1)
    expect(intern?.find('.experience-item__summary').text()).toBe(
      'Worked on the first e-marketplace for building materials in Malaysia. Built an interactive Unity app for the eBuild grand launch: guests typed their name and a message, which appeared live on a billboard in a 3D city scene with firework effects.',
    )
  })

  it('shows the education card with year-only dates and the FYP', () => {
    const wrapper = mount(ExperienceSection)
    const card = wrapper.find('.education-card')

    expect(wrapper.text()).toContain('Education · Universiti Malaysia Pahang Al-Sultan Abdullah')
    expect(card.findAll('li')).toHaveLength(2)
    expect(card.text()).toContain('Feb 2020 — Mar 2023')
    expect(card.text()).toContain('2017 — 2020')
    expect(card.text()).toContain('FYP: a web app of Malaysian traditional food recipes.')
  })

  // The CSS reset only removes bullets/numbers from lists marked role="list" (see reset.css).
  // Without it the browser draws "1." / "•" next to every entry, which the design doesn't have.
  it('marks every list role="list" so the reset hides the browser bullets and numbers', () => {
    const wrapper = mount(ExperienceSection)
    const lists = wrapper.findAll('ul, ol')

    expect(lists.length).toBeGreaterThan(0)
    for (const list of lists) {
      expect(list.attributes('role')).toBe('list')
    }
  })
})
