// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import HelpInfoButton from '@/components/EditorComponents/HelpInfoButton.vue'
import { DEFAULT_LOCALE, i18n, setLocale } from '@/i18n'

describe('HelpInfoButton', () => {
  afterEach(() => {
    setLocale(DEFAULT_LOCALE)
    window.localStorage.clear()
  })

  it('updates AAS help content when the UI locale changes', async () => {
    setLocale('en')
    const wrapper = mount(HelpInfoButton, {
      props: { helpType: 'idShort' },
      global: {
        plugins: [i18n],
        stubs: {
          'v-btn': true,
          'v-tooltip': {
            template: '<div><slot name="activator" :props="{}" /><slot /></div>',
          },
        },
      },
    })

    expect(wrapper.text()).toContain('Short name of the element')

    setLocale('ko')
    await nextTick()

    expect(wrapper.text()).toContain('요소의 짧은 이름입니다')
  })
})
