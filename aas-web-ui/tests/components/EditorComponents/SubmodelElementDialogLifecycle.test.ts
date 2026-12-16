// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SubmodelElementDraftForm from '@/components/EditorComponents/SubmodelElementDraftForm.vue'
import SubmodelElementForm from '@/components/EditorComponents/SubmodelElementForm.vue'
import { i18n, setLocale } from '@/i18n'

vi.mock('vue-router', () => ({
  useRoute: () => ({ query: {} }),
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('@/composables/Client/SMRepositoryClient', () => ({
  useSMRepositoryClient: () => ({
    fetchSme: vi.fn(),
    postSubmodelElement: vi.fn(),
    putSubmodelElement: vi.fn(),
  }),
}))

vi.mock('@/store/NavigationStore', () => ({
  useNavigationStore: () => ({
    dispatchSnackbar: vi.fn(),
    dispatchTriggerTreeviewReload: vi.fn(),
  }),
}))

const slotStub = { template: '<div><slot /></div>' }
const labelStub = { props: ['label'], template: '<div>{{ label }}</div>' }

describe('SubmodelElement dialog lifecycle', () => {
  beforeEach(() => {
    setLocale('en')
  })

  it('hands the selected type off after the type picker closes', async () => {
    const wrapper = mount(SubmodelElementForm, {
      props: { modelValue: true, parentElement: { modelType: 'Submodel' } },
      global: {
        plugins: [i18n],
        stubs: {
          'v-dialog': slotStub,
          'v-card': slotStub,
          'v-card-title': slotStub,
          'v-card-actions': slotStub,
          'v-divider': true,
          'v-spacer': true,
          'v-combobox': { props: ['modelValue'], template: '<div />' },
          'v-btn': { template: '<button><slot /></button>' },
        },
      },
    })

    await wrapper.findAll('button').find(button => button.text() === 'Next')!.trigger('click')
    await flushPromises()

    expect(wrapper.emitted('update:model-value')?.at(-1)).toEqual([false])
    expect(wrapper.emitted('open-create-sme-dialog')).toHaveLength(1)
  })

  it('reports cancellation so the pending parent can be cleared', async () => {
    const wrapper = mount(SubmodelElementForm, {
      props: { modelValue: true, parentElement: { modelType: 'Operation' } },
      global: {
        plugins: [i18n],
        stubs: {
          'v-dialog': slotStub,
          'v-card': slotStub,
          'v-card-title': slotStub,
          'v-card-actions': slotStub,
          'v-divider': true,
          'v-spacer': true,
          'v-combobox': { template: '<div />' },
          'v-btn': { template: '<button><slot /></button>' },
        },
      },
    })

    await wrapper.findAll('button').find(button => button.text() === 'Cancel')!.trigger('click')

    expect(wrapper.emitted('cancelled')).toHaveLength(1)
  })

  it('renders the type picker copy in Korean', () => {
    setLocale('ko')
    const wrapper = mount(SubmodelElementForm, {
      props: { modelValue: true, parentElement: { modelType: 'Submodel' } },
      global: {
        plugins: [i18n],
        stubs: {
          'v-dialog': slotStub,
          'v-card': slotStub,
          'v-card-title': slotStub,
          'v-card-actions': slotStub,
          'v-divider': true,
          'v-spacer': true,
          'v-combobox': { props: ['label'], template: '<div>{{ label }}</div>' },
          'v-btn': { template: '<button><slot /></button>' },
        },
      },
    })

    expect(wrapper.text()).toContain('새 Submodel Element 생성')
    expect(wrapper.text()).toContain('Submodel Element 유형 선택')
    expect(wrapper.text()).toContain('취소')
    expect(wrapper.text()).toContain('다음')
  })

  it('initializes a detached form that mounts with modelValue already true', async () => {
    const wrapper = mount(SubmodelElementDraftForm, {
      props: {
        modelValue: true,
        modelType: 'Property',
        isNew: true,
        detached: true,
      },
      global: {
        plugins: [i18n],
        stubs: {
          'v-dialog': slotStub,
          'v-card': slotStub,
          'v-card-title': slotStub,
          'v-card-text': slotStub,
          'v-card-actions': slotStub,
          'v-divider': true,
          'v-spacer': true,
          'v-btn': slotStub,
          'v-expansion-panels': slotStub,
          'v-expansion-panel': slotStub,
          'v-expansion-panel-title': slotStub,
          'v-expansion-panel-text': slotStub,
          'TextInput': true,
          'MultiLanguageTextInput': true,
          'SelectInput': true,
          'ReferenceInput': true,
          'QualifierInput': true,
          'EmbeddedDataSpecificationInput': true,
        },
      },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('Create Property')
  })

  it('renders the Submodel Element detail form in Korean', async () => {
    setLocale('ko')
    const wrapper = mount(SubmodelElementDraftForm, {
      props: {
        modelValue: true,
        modelType: 'File',
        isNew: true,
        detached: true,
      },
      global: {
        plugins: [i18n],
        stubs: {
          'v-dialog': slotStub,
          'v-card': slotStub,
          'v-card-title': slotStub,
          'v-card-text': slotStub,
          'v-card-actions': slotStub,
          'v-alert': slotStub,
          'v-divider': true,
          'v-spacer': true,
          'v-btn': { template: '<button><slot /></button>' },
          'v-expansion-panels': slotStub,
          'v-expansion-panel': slotStub,
          'v-expansion-panel-title': slotStub,
          'v-expansion-panel-text': slotStub,
          'TextInput': labelStub,
          'MultiLanguageTextInput': labelStub,
          'SelectInput': labelStub,
          'ReferenceInput': labelStub,
          'QualifierInput': true,
          'EmbeddedDataSpecificationInput': true,
        },
      },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('File 생성')
    expect(wrapper.text()).toContain('상세 정보')
    expect(wrapper.text()).toContain('표시 이름')
    expect(wrapper.text()).toContain('값')
    expect(wrapper.text()).toContain('첨부 파일 엔드포인트가 없습니다')
    expect(wrapper.text()).toContain('콘텐츠 유형')
    expect(wrapper.text()).toContain('경로 또는 URL')
    expect(wrapper.text()).toContain('데이터 명세')
    expect(wrapper.text()).toContain('취소')
    expect(wrapper.text()).toContain('저장')
  })

  it('keeps a detached draft open until the parent confirms persistence', async () => {
    const wrapper = mount(SubmodelElementDraftForm, {
      props: {
        modelValue: true,
        modelType: 'Property',
        isNew: true,
        detached: true,
      },
      global: {
        plugins: [i18n],
        stubs: {
          'v-dialog': slotStub,
          'v-card': slotStub,
          'v-card-title': slotStub,
          'v-card-text': slotStub,
          'v-card-actions': slotStub,
          'v-divider': true,
          'v-spacer': true,
          'v-btn': slotStub,
          'v-alert': slotStub,
          'v-expansion-panels': slotStub,
          'v-expansion-panel': slotStub,
          'v-expansion-panel-title': slotStub,
          'v-expansion-panel-text': slotStub,
          'TextInput': true,
          'MultiLanguageTextInput': true,
          'SelectInput': true,
          'ReferenceInput': true,
          'QualifierInput': true,
          'EmbeddedDataSpecificationInput': true,
        },
      },
    })
    await flushPromises()
    ;(wrapper.vm as any).draft.idShort = 'value'

    await (wrapper.vm as any).save()
    const savedEvent = wrapper.emitted('saved')?.at(-1)

    expect(savedEvent).toBeDefined()
    expect(typeof savedEvent?.[1]).toBe('function')
    expect((wrapper.vm as any).saving).toBe(true)
    expect(wrapper.emitted('update:model-value')?.at(-1)).not.toEqual([false])

    const complete = savedEvent?.[1] as ((success: boolean, messages?: string[]) => void) | undefined
    complete?.(false, ['The owning Operation changed.'])
    await flushPromises()

    expect((wrapper.vm as any).saving).toBe(false)
    expect(wrapper.text()).toContain('The owning Operation changed.')
    expect(wrapper.emitted('update:model-value')?.at(-1)).not.toEqual([false])
  })
})
