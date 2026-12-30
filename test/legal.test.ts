import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import PrivacyPage from '../src/pages/privacy.vue'
import UsersPage from '../src/pages/users.vue'

describe.each([
  { page: PrivacyPage, title: 'Privacy Policy', count: 9 },
  { page: UsersPage, title: 'User Agreement', count: 13 },
])('$title', ({ page, title, count }) => {
  it('keeps desktop and mobile navigation inside the current document', async () => {
    const wrapper = mount(page)
    const goTop = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    try {
      expect(wrapper.get('h1').text()).toBe(title)
      expect(wrapper.findAll('a, form')).toHaveLength(0)
      const sections = wrapper.findAll('article section')
      const buttons = wrapper.findAll('nav .contents button')
      const select = wrapper.get('select')
      expect(sections).toHaveLength(count)
      expect(buttons).toHaveLength(count + 1)
      expect(select.findAll('option')).toHaveLength(count + 1)

      for (const [index, section] of sections.entries()) {
        expect(section.findAll('p').length).toBeGreaterThan(0)
        const scroll = vi.fn()
        section.get('h2').element.scrollIntoView = scroll
        await buttons[index + 1].trigger('click')
        expect(scroll).toHaveBeenCalledTimes(1)
        await select.setValue('0')
        expect(goTop).toHaveBeenCalledWith(0, 0)
        await select.setValue(String(index + 1))
        expect(scroll).toHaveBeenCalledTimes(2)
      }
    }
    finally {
      wrapper.unmount()
      goTop.mockRestore()
    }
  })
})
