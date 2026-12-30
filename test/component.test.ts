import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import HomePage from '../src/pages/index.vue'

describe('Comhe homepage', () => {
  it('links to the feature overview and FAQ on this page', () => {
    const page = mount(HomePage)
    expect(page.get('.intro a').attributes('href')).toBe('#features')
    expect(page.get('header a[href="#faq"]').text()).toBe('FAQ')

    expect(page.get('#features').findAll('h2').map(heading => heading.text())).toMatchSnapshot()
    expect(page.get('#faq').findAll('summary').length).toBeGreaterThan(0)
  })

  it('opens support from the header and FAQ and keeps the email address consistent', async () => {
    const page = mount(HomePage)
    const dialog = page.get('dialog')
    const showModal = vi.fn()
    dialog.element.showModal = showModal
    await page.get('header button').trigger('click')
    await page.get('#faq button').trigger('click')
    expect(showModal).toHaveBeenCalledTimes(2)
    const address = page.get('footer a[href^="mailto:"]').text()
    expect(address).toBe('arabellam@pinnaclemanagement.lol')
    expect(dialog.get('a').attributes('href')).toBe(`mailto:${address}`)
  })

  it('preserves both legal routes', () => {
    const page = mount(HomePage)
    expect(page.get('a[href="/privacy"]').text()).toBe('Privacy Policy')
    expect(page.get('a[href="/users"]').text()).toBe('User Agreement')
  })
})
