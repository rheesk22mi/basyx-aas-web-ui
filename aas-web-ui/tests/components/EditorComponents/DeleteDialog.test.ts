// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DeleteDialog from '@/components/EditorComponents/DeleteDialog.vue'
import { DEFAULT_LOCALE, i18n, setLocale } from '@/i18n'

vi.mock('vue-router', () => ({
  useRoute: () => ({ query: {} }),
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('@/composables/AAS/OperationTreeMutation', () => ({
  useOperationTreeMutation: () => ({ mutateOperation: vi.fn() }),
}))

vi.mock('@/composables/AAS/SMHandling', () => ({
  useSMHandling: () => ({ fetchSmDescriptor: vi.fn() }),
}))

vi.mock('@/composables/Client/AASRepositoryClient', () => ({
  useAASRepositoryClient: () => ({
    deleteSubmodelRef: vi.fn(),
    getAasEndpointById: vi.fn(),
  }),
}))

vi.mock('@/composables/Client/SMRegistryClient', () => ({
  useSMRegistryClient: () => ({ deleteSubmodelDescriptor: vi.fn() }),
}))

vi.mock('@/composables/Client/SMRepositoryClient', () => ({
  useSMRepositoryClient: () => ({ getSmEndpointById: vi.fn() }),
}))

vi.mock('@/composables/RequestHandling', () => ({
  useRequestHandling: () => ({ deleteRequest: vi.fn() }),
}))

vi.mock('@/store/AASDataStore', () => ({
  useAASStore: () => ({
    dispatchSelectedAAS: vi.fn(),
    dispatchSelectedNode: vi.fn(),
    getSelectedAAS: { id: 'urn:example:aas' },
  }),
}))

vi.mock('@/store/InfrastructureStore', () => ({
  useInfrastructureStore: () => ({
    getSelectedInfrastructure: { components: {} },
  }),
}))

vi.mock('@/store/NavigationStore', () => ({
  useNavigationStore: () => ({
    dispatchSnackbar: vi.fn(),
    dispatchTriggerTreeviewReload: vi.fn(),
  }),
}))

const slotStub = { template: '<div><slot /></div>' }

function mountDialog () {
  return mount(DeleteDialog, {
    props: {
      element: {
        idShort: 'Temperature',
        modelType: 'Property',
      },
      modelValue: true,
    },
    global: {
      plugins: [i18n],
      stubs: {
        'v-btn': { template: '<button><slot /></button>' },
        'v-card': slotStub,
        'v-card-actions': slotStub,
        'v-card-text': slotStub,
        'v-card-title': slotStub,
        'v-dialog': slotStub,
        'v-divider': true,
        'v-spacer': true,
      },
    },
  })
}

describe('DeleteDialog', () => {
  afterEach(() => {
    setLocale(DEFAULT_LOCALE)
  })

  it('renders the delete confirmation in Korean', () => {
    setLocale('ko')
    const wrapper = mountDialog()

    expect(wrapper.text()).toContain('삭제 확인')
    expect(wrapper.text()).toContain('Property의 IdShort Temperature을(를) 삭제하시겠습니까?')
    expect(wrapper.text()).toContain('취소')
    expect(wrapper.text()).toContain('삭제')
  })
})
