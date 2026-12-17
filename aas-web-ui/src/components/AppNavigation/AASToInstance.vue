<!--
SPDX-FileCopyrightText: 2025 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-dialog v-model="instanceDialog" max-width="800px">
    <v-card>
      <v-card-title>{{ t('navigation.aasInstance.title') }}</v-card-title>
      <v-divider />

      <v-card-text>
        <i18n-t keypath="navigation.aasInstance.selected" tag="div">
          <template #id>
            <span class="text-primary font-weight-bold">{{ aas.id }}</span>
          </template>
        </i18n-t>

        <SubmodelSelection
          :loading="submodelsLoading"
          :selected="selected"
          :submodel-ids="submodelIds"
          @update:selected="updateSelectedSubmodels"
        />
        <!-- ID Suffix for new Instances -->
        <v-text-field
          v-model="idSuffix"
          class="mt-6"
          density="compact"
          :label="t('navigation.aasInstance.idSuffix')"
          :rules="[rules.required]"
          variant="outlined"
        />
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-spacer />
        <v-btn @click="instanceDialog = false">{{ t('common.action.cancel') }}</v-btn>

        <v-btn
          color="primary"
          :disabled="submodelsLoading"
          :loading="instantiationLoading"
          variant="tonal"
          @click="instantiate"
        >{{ t('navigation.aasInstance.action.instantiate') }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { types as aasTypes, jsonization } from '@aas-core-works/aas-core3.1-typescript'
  import { useI18n } from 'vue-i18n'
  import { useAASHandling } from '@/composables/AAS/AASHandling'
  import { useSMHandling } from '@/composables/AAS/SMHandling'
  import { useSubmodelSelectionLoader } from '@/composables/AAS/SubmodelSelectionLoader'
  import { useAASRepositoryClient } from '@/composables/Client/AASRepositoryClient'
  import { useSMRepositoryClient } from '@/composables/Client/SMRepositoryClient'
  import { useIDUtils } from '@/composables/IDUtils'
  import { useNavigationStore } from '@/store/NavigationStore'

  const { postAas } = useAASRepositoryClient()
  const { fetchAasById, aasIsAvailableById } = useAASHandling()
  const { postSubmodel } = useSMRepositoryClient()
  const { fetchSmById, smIsAvailableById } = useSMHandling()
  const { generateUUID } = useIDUtils()
  const { submodelIds, selected, submodelsLoading, loadSubmodels, resetSubmodels } = useSubmodelSelectionLoader()

  const navigationStore = useNavigationStore()
  const { t } = useI18n({ useScope: 'global' })

  const props = defineProps<{
    modelValue: boolean
    aas: any
  }>()

  const emit = defineEmits<{
    (event: 'update:model-value', value: boolean): void
  }>()

  const instanceDialog = ref(false)
  const instantiationLoading = ref(false)

  const idSuffix = ref<string>('')

  const rules = {
    required: (value: string) => !!value?.trim() || t('navigation.aasInstance.validation.idSuffixRequired'),
  }

  onMounted(() => {
    idSuffix.value = '_instance_' + generateUUID()
  })

  watch(
    () => props.modelValue,
    async value => {
      instanceDialog.value = value
      resetSubmodels()
      instantiationLoading.value = false

      // Generate new ID Suffix on dialog open
      if (value) {
        idSuffix.value = '_instance_' + generateUUID()
      }

      if (value && props.aas) await loadSubmodels(props.aas.id)
    },
  )

  watch(
    () => instanceDialog.value,
    value => {
      emit('update:model-value', value)
    },
  )

  function updateSelectedSubmodels (value: string[]): void {
    selected.value = value
  }

  async function instantiate (): Promise<void> {
    instantiationLoading.value = true
    try {
      // Validate ID Suffix
      if (!idSuffix.value?.trim()) {
        navigationStore.dispatchSnackbar({
          status: true,
          timeout: 4000,
          color: 'error',
          btnColor: 'buttonText',
          text: t('navigation.aasInstance.validation.idSuffixEmpty'),
        })
        return
      }

      // Fetch the AAS
      const fetchedAAS = await fetchAasById(props.aas.id)
      if (!fetchedAAS) {
        throw new Error(t('navigation.aasInstance.feedback.fetchAasFailed'))
      }

      // Check if AAS with new ID already exists
      const newAASId = props.aas.id + idSuffix.value.trim()
      const aasExists = await aasIsAvailableById(newAASId)

      if (aasExists) {
        navigationStore.dispatchSnackbar({
          status: true,
          timeout: 4000,
          color: 'error',
          btnColor: 'buttonText',
          text: t('navigation.aasInstance.feedback.aasExists', { id: newAASId }),
        })
        return
      }

      fetchedAAS.id = newAASId

      // create AAS Core Works AAS
      const instanceOrError = jsonization.assetAdministrationShellFromJsonable(fetchedAAS)
      if (instanceOrError.error !== null) {
        throw new Error(t('navigation.aasInstance.feedback.convertAasFailed', { error: instanceOrError.error }))
      }
      const coreworksAAS = instanceOrError.mustValue()

      // Change the asset kind of the AAS to "Instance"
      if (!coreworksAAS.assetInformation) {
        throw new Error(t('navigation.aasInstance.feedback.assetInformationMissing'))
      }
      coreworksAAS.assetInformation.assetKind = aasTypes.AssetKind.Instance
      // Clear existing submodel references for rebuilding
      coreworksAAS.submodels = []

      if (!fetchedAAS.submodels || fetchedAAS.submodels.length === 0) {
        // No submodels to process, just post the AAS
        await postAas(coreworksAAS)
        instanceDialog.value = false
        navigationStore.dispatchTriggerAASListReload()
        return
      }

      // Filter submodels that are selected
      interface SubmodelRef {
        keys: Array<{ value: string }>
      }
      const selectedSubmodelRefs = fetchedAAS.submodels.filter((submodelRef: SubmodelRef) => {
        if (!submodelRef.keys?.[0]?.value) return false
        return selected.value.includes(submodelRef.keys[0].value)
      })

      // Fetch all selected submodels in parallel
      const fetchedSubmodels = await Promise.all(
        selectedSubmodelRefs.map(async (submodelRef: SubmodelRef) => {
          const submodelId = submodelRef.keys[0].value
          const fetchedSubmodel = await fetchSmById(submodelId)
          if (!fetchedSubmodel) {
            throw new Error(t('navigation.aasInstance.feedback.fetchSubmodelFailed', { id: submodelId }))
          }
          return { originalId: submodelId, submodel: fetchedSubmodel }
        }),
      )

      // Check if any submodels with new IDs already exist
      const existingSubmodelChecks = await Promise.all(
        fetchedSubmodels.map(async ({ originalId }) => {
          const newSubmodelId = originalId + idSuffix.value.trim()
          const smExists = await smIsAvailableById(newSubmodelId)
          return { newSubmodelId, exists: smExists }
        }),
      )

      const existingSubmodel = existingSubmodelChecks.find(check => check.exists)
      if (existingSubmodel) {
        navigationStore.dispatchSnackbar({
          status: true,
          timeout: 4000,
          color: 'error',
          btnColor: 'buttonText',
          text: t('navigation.aasInstance.feedback.submodelExists', { id: existingSubmodel.newSubmodelId }),
        })
        return
      }

      // Process submodels
      const submodelsToAttach: aasTypes.Submodel[] = []
      for (const { originalId, submodel } of fetchedSubmodels) {
        const newSubmodelId = originalId + idSuffix.value.trim()

        submodel.id = newSubmodelId

        // Create Core Works Submodel
        const submodelOrError = jsonization.submodelFromJsonable(submodel)
        if (submodelOrError.error !== null) {
          throw new Error(t('navigation.aasInstance.feedback.convertSubmodelFailed', { error: submodelOrError.error }))
        }
        const coreworksSubmodel = submodelOrError.mustValue()

        // Change the submodel kind of the Submodel to "Instance"
        submodel.kind = aasTypes.ModellingKind.Instance

        submodelsToAttach.push(coreworksSubmodel)

        // Add submodel reference to AAS
        coreworksAAS.submodels.push(
          new aasTypes.Reference(aasTypes.ReferenceTypes.ModelReference, [
            new aasTypes.Key(aasTypes.KeyTypes.Submodel, coreworksSubmodel.id),
          ]),
        )
      }

      // Post all Submodels in parallel
      await Promise.all(submodelsToAttach.map(submodel => postSubmodel(submodel)))

      // Post AAS after Submodels
      await postAas(coreworksAAS)

      // Close Dialog
      instanceDialog.value = false

      // Reload AAS List
      navigationStore.dispatchTriggerAASListReload()

      navigationStore.dispatchSnackbar({
        status: true,
        timeout: 3000,
        color: 'success',
        btnColor: 'buttonText',
        text: t('navigation.aasInstance.feedback.success'),
      })
    } catch (error) {
      navigationStore.dispatchSnackbar({
        status: true,
        timeout: 4000,
        color: 'error',
        btnColor: 'buttonText',
        text: t('navigation.aasInstance.feedback.failed', {
          error: error instanceof Error ? error.message : String(error),
        }),
      })
    } finally {
      instantiationLoading.value = false
    }
  }
</script>
