// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { types as aasTypes } from '@aas-core-works/aas-core3.1-typescript'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, nextTick } from 'vue'
import ReferenceInput from '@/components/EditorComponents/InputTypes/ReferenceInput.vue'
import SelectInput from '@/components/EditorComponents/InputTypes/SelectInput.vue'
import { DEFAULT_LOCALE, i18n, setLocale } from '@/i18n'

const comboboxStub = defineComponent({
  name: 'VCombobox',
  props: {
    items: Array,
    label: String,
    modelValue: null,
  },
  template: '<div class="combobox">{{ label }}</div>',
})

const buttonStub = defineComponent({
  name: 'VBtn',
  props: {
    text: String,
  },
  template: '<button>{{ text }}</button>',
})

const textFieldStub = defineComponent({
  name: 'VTextField',
  props: {
    label: String,
  },
  template: '<div class="text-field">{{ label }}</div>',
})

const listItemStub = {
  template: '<div><slot name="prepend" /><slot name="title" /><slot /></div>',
}

describe('shared input localization', () => {
  afterEach(() => {
    setLocale(DEFAULT_LOCALE)
  })

  it('localizes SelectInput option titles without changing their AAS values', async () => {
    setLocale('ko')
    const wrapper = mount(SelectInput, {
      props: {
        label: 'Asset 종류',
        modelValue: null,
        type: 'assetKind',
      },
      global: {
        plugins: [i18n],
        stubs: {
          'v-combobox': comboboxStub,
        },
      },
    })

    const options = wrapper.findComponent({ name: 'VCombobox' }).props('items') as Array<{
      title: string
      value: aasTypes.AssetKind
    }>
    expect(options).toEqual(expect.arrayContaining([
      { title: '인스턴스', value: aasTypes.AssetKind.Instance },
      { title: '유형', value: aasTypes.AssetKind.Type },
      { title: '역할', value: aasTypes.AssetKind.Role },
      { title: '해당 없음', value: aasTypes.AssetKind.NotApplicable },
    ]))

    setLocale('en')
    await nextTick()

    const englishOptions = wrapper.findComponent({ name: 'VCombobox' }).props('items') as Array<{
      title: string
    }>
    expect(englishOptions.map(option => option.title)).toEqual(expect.arrayContaining([
      'Instance',
      'Type',
      'Role',
      'Not Applicable',
    ]))
  })

  it('localizes ReferenceInput fields, reference types, and actions', () => {
    setLocale('ko')
    const reference = new aasTypes.Reference(aasTypes.ReferenceTypes.ModelReference, [
      new aasTypes.Key(aasTypes.KeyTypes.GlobalReference, 'urn:example:key'),
    ])
    const wrapper = mount(ReferenceInput, {
      props: {
        label: 'Semantic ID',
        modelValue: reference,
        showRemoveButton: true,
      },
      global: {
        plugins: [i18n],
        stubs: {
          'v-btn': buttonStub,
          'v-combobox': comboboxStub,
          'v-divider': true,
          'v-list-item': listItemStub,
          'v-messages': true,
          'v-text-field': textFieldStub,
        },
      },
    })

    const comboboxes = wrapper.findAllComponents({ name: 'VCombobox' })
    expect(comboboxes[0].props('label')).toBe('참조 유형')
    expect(comboboxes[0].props('items')).toEqual(expect.arrayContaining([
      { title: '외부 참조', value: aasTypes.ReferenceTypes.ExternalReference },
      { title: '모델 참조', value: aasTypes.ReferenceTypes.ModelReference },
    ]))
    expect(comboboxes[1].props('label')).toBe('Key 유형')
    expect(wrapper.findComponent({ name: 'VTextField' }).props('label')).toBe('값')
    expect(wrapper.findAllComponents({ name: 'VBtn' }).map(button => button.props('text')))
      .toEqual(['Key 추가', '참조 제거'])
  })
})
