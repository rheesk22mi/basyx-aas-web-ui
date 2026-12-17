<!--
SPDX-FileCopyrightText: 2025 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-dialog v-model="deleteDialog" :width="800">
    <v-sheet border rounded="lg">
      <v-card-title class="bg-cardHeader">{{ t('navigation.deleteAas.title') }}</v-card-title>
      <v-divider />

      <v-card-text class="overflow-y-auto" style="max-height: calc(100vh - 296px)">
        <v-alert border="start" variant="tonal">
          <i18n-t keypath="navigation.deleteAas.confirmation" tag="span">
            <template #id>
              <span class="text-primary font-weight-bold">{{ aas?.id }}</span>
            </template>
          </i18n-t>
        </v-alert>

        <v-checkbox v-model="deleteSubmodels" hide-details :label="t('navigation.deleteAas.alsoDeleteSubmodels')" />

        <v-alert
          v-if="deleteSubmodels"
          border
          class="mb-2"
          color="warning"
          variant="tonal"
        >
          {{ t('navigation.deleteAas.sharedReferenceWarning') }}
        </v-alert>

        <SubmodelSelection
          v-if="deleteSubmodels"
          :loading="submodelsLoading"
          :selected="selected"
          :submodel-ids="submodelIds"
          @update:selected="updateSelectedSubmodels"
        />
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-spacer />
        <v-btn rounded="lg" :text="t('common.action.cancel')" @click="deleteDialog = false" />

        <v-btn
          class="text-buttonText"
          color="error"
          :disabled="deleteSubmodels && submodelsLoading"
          :loading="deleteLoading"
          rounded="lg"
          :text="t('common.action.delete')"
          variant="flat"
          @click="confirmDelete"
        />
      </v-card-actions>
    </v-sheet>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { useI18n } from 'vue-i18n'
  import { useRoute, useRouter } from 'vue-router'
  import { useAASHandling } from '@/composables/AAS/AASHandling'
  import { useSMHandling } from '@/composables/AAS/SMHandling'
  import { useSubmodelSelectionLoader } from '@/composables/AAS/SubmodelSelectionLoader'
  import { useAASDiscoveryClient } from '@/composables/Client/AASDiscoveryClient'
  import { useAASRegistryClient } from '@/composables/Client/AASRegistryClient'
  import { useSMRegistryClient } from '@/composables/Client/SMRegistryClient'
  import { useAASStore } from '@/store/AASDataStore'
  import { useInfrastructureStore } from '@/store/InfrastructureStore'
  import { useNavigationStore } from '@/store/NavigationStore'
  import { isComponentActiveForTemplate } from '@/utils/InfrastructureUtils'

  // Vue Router
  const route = useRoute()
  const router = useRouter()

  // Stores
  const aasStore = useAASStore()
  const infrastructureStore = useInfrastructureStore()
  const navigationStore = useNavigationStore()
  const { t } = useI18n({ useScope: 'global' })

  // Composables
  const { deleteAasById } = useAASHandling()
  const { deleteSmById } = useSMHandling()
  const { submodelIds, selected, submodelsLoading, loadSubmodels, resetSubmodels } = useSubmodelSelectionLoader()
  const { deleteAasDescriptor } = useAASRegistryClient()
  const { deleteSubmodelDescriptor } = useSMRegistryClient()
  const { deleteAssetLinksForAas } = useAASDiscoveryClient()

  const props = defineProps<{
    modelValue: boolean
    aas: any
    listLoadingState: boolean
  }>()

  const emit = defineEmits<{
    (event: 'update:model-value', value: boolean): void
  }>()

  const deleteDialog = ref(false) // Variable to store if the delete dialog is open
  const deleteLoading = ref(false) // Variable to store if the AAS is being deleted
  const deleteSubmodels = ref(false) // Variable to store if the Submodels should be deleted

  const selectedInfrastructure = computed(() => infrastructureStore.getSelectedInfrastructure)
  const aasRegistryActive = computed(() =>
    isComponentActiveForTemplate(selectedInfrastructure.value, 'AASRegistry'),
  )
  const submodelRegistryActive = computed(() =>
    isComponentActiveForTemplate(selectedInfrastructure.value, 'SubmodelRegistry'),
  )
  const aasDiscoveryActive = computed(() =>
    isComponentActiveForTemplate(selectedInfrastructure.value, 'AASDiscovery'),
  )
  const aasRepoHasRegistryIntegration = computed(
    () =>
      !aasRegistryActive.value
      || (selectedInfrastructure.value?.components?.AASRepo?.hasRegistryIntegration ?? true),
  )
  const submodelRepoHasRegistryIntegration = computed(
    () =>
      !submodelRegistryActive.value
      || (selectedInfrastructure.value?.components?.SubmodelRepo?.hasRegistryIntegration ?? true),
  )
  const aasRegistryHasDiscoveryIntegration = computed(
    () =>
      !aasRegistryActive.value
      || !aasDiscoveryActive.value
      || (selectedInfrastructure.value?.components?.AASRegistry?.hasDiscoveryIntegration ?? true),
  )

  watch(
    () => props.modelValue,
    async value => {
      deleteDialog.value = value
      resetSubmodels()

      // Only load Submodel Ids when dialog is opened
      if (value) await loadSubmodels(props.aas.id, { aasId: props.aas.id })
    },
  )

  watch(
    () => deleteDialog.value,
    value => {
      emit('update:model-value', value)
    },
  )

  function updateSelectedSubmodels (value: string[]): void {
    selected.value = value
  }

  async function confirmDelete (): Promise<void> {
    deleteLoading.value = true
    let error = false
    const warnings: string[] = []
    try {
      if (deleteSubmodels.value) {
        // Extract all references in an array called submodelIds from each keys[0].value
        const submodelIds = selected.value
        // Remove each submodel
        for (const submodelId of submodelIds) {
          error = error || !(await deleteSmById(submodelId, props.aas.id))
          if (!error && !submodelRepoHasRegistryIntegration.value) {
            const descriptorDeleted = await deleteSubmodelDescriptor(submodelId)
            if (!descriptorDeleted) {
              warnings.push(t('navigation.deleteAas.feedback.submodelDescriptorFailed', { id: submodelId }))
            }
          }
        }
      }

      error = error || !(await removeAAS(props.aas))

      if (!error && !aasRepoHasRegistryIntegration.value) {
        const descriptorDeleted = await deleteAasDescriptor(props.aas.id)
        if (!descriptorDeleted) {
          warnings.push(t('navigation.deleteAas.feedback.aasDescriptorFailed', { id: props.aas.id }))
        }
      }

      if (!error && !aasRegistryHasDiscoveryIntegration.value) {
        const assetLinksDeleted = await deleteAssetLinksForAas(props.aas.id)
        if (!assetLinksDeleted) {
          warnings.push(t('navigation.deleteAas.feedback.discoveryLinksFailed', { id: props.aas.id }))
        }
      }
    } finally {
      deleteDialog.value = false
      deleteSubmodels.value = false

      if (!error) {
        // Check if the selected AAS is the one being deleted
        if (aasStore.getSelectedAAS.id === props.aas.id) {
          const query = structuredClone(route.query)
          if (Object.hasOwn(query, 'aas')) delete query.aas
          if (Object.hasOwn(query, 'path')) delete query.path

          router.push({ query: query })
          aasStore.dispatchSelectedAAS({})
        }
        navigationStore.dispatchTriggerAASListReload() // Reload AAS List
      }

      if (warnings.length > 0) {
        navigationStore.dispatchSnackbar({
          status: true,
          timeout: 9000,
          color: 'warning',
          btnColor: 'buttonText',
          baseError: t('navigation.deleteAas.feedback.synchronizationWarning'),
          extendedError: warnings.join('\n'),
        })
      }
      deleteLoading.value = false
    }
  }

  async function removeAAS (AAS: any): Promise<boolean> {
    // return if loading state is true -> prevents multiple requests
    if (props.listLoadingState) {
      navigationStore.dispatchSnackbar({
        status: true,
        timeout: 4000,
        color: 'error',
        btnColor: 'buttonText',
        text: t('navigation.deleteAas.feedback.waitForRequest'),
      })
      return false
    }
    return await deleteAasById(AAS.id)
  }
</script>
