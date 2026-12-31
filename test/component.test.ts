import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import Home from '../src/pages/index.vue'

describe('Vilog homepage', () => {
  it('links to the sections, support email and legal pages', () => {
    const page = mount(Home)
    const links = page.findAll('a').map(link => link.attributes('href') ?? '')
    for (const hash of links.filter(href => href.startsWith('#')))
      expect(page.find(hash).exists()).toBe(true)

    expect([...new Set(links)]).toMatchSnapshot()
  })

  it('previews each photo with its own caption and discards cancelled edits', async () => {
    const page = mount(Home)
    // jsdom has no native dialog actions.
    const dialog = page.get('dialog').element
    dialog.showModal = vi.fn()
    dialog.close = vi.fn()

    await page.get('.try').trigger('click')
    expect(dialog.showModal).toHaveBeenCalledOnce()
    await page.get('input').setValue('Quiet evening')
    await page.get('.choices [aria-label="Road trip"]').trigger('click')
    expect(page.get('input').element.value).toBe('')
    await page.get('input').setValue('On the road')
    await page.get('form').trigger('submit')
    expect(dialog.close).toHaveBeenCalledOnce()
    expect(page.get('.caption').text()).toBe('On the road')

    await page.get('.strip [aria-label="Golden hour"]').trigger('click')
    expect(page.get('.caption').text()).toBe('Quiet evening')
    await page.get('.picture').trigger('click')
    await page.get('input').setValue('Discard this')
    await page.get('[aria-label="Close"]').trigger('click')
    expect(page.get('.caption').text()).toBe('Quiet evening')
  })
})
