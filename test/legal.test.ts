import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import Privacy from '../src/pages/privacy.vue'
import Agreement from '../src/pages/users.vue'

describe('Legal documents', () => {
  it.each([
    ['Privacy Policy', Privacy, 9],
    ['User Agreement', Agreement, 13],
  ] as const)('keeps navigation inside %s', async (title, component, count) => {
    const page = mount(component)
    await nextTick()
    expect(page.get('h1').text()).toBe(title)
    const chapters = page.findAll('article h2').map(h => `#${h.attributes('id')}`)
    expect(chapters).toHaveLength(count)
    expect(page.findAll('a').map(a => a.attributes('href'))).toEqual([...chapters, '#top'])

    const toggle = page.get('nav button')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
    await page.get('nav a').trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('false')
    page.unmount()
  })
})
