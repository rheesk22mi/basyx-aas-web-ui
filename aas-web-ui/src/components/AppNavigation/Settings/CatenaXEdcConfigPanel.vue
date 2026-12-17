<!--
SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-container class="pa-0">
    <v-alert
      class="mb-3"
      density="compact"
      icon="mdi-shield-key-outline"
      :text="t('navigation.infrastructureManagement.catenaX.edcConfig.storageNotice')"
      type="info"
      variant="tonal"
    />

    <v-text-field
      v-model="proxyIdModel"
      autocomplete="off"
      bg-color="surface-light"
      density="compact"
      flat
      :label="t('navigation.infrastructureManagement.catenaX.edcConfig.proxyId')"
      placeholder="default"
      variant="outlined"
    />

    <div class="d-flex align-center mt-2 mb-2">
      <div>
        <div class="text-subtitle-1 font-weight-medium">
          {{ t('navigation.infrastructureManagement.catenaX.edcConfig.partnersTitle') }}
        </div>

        <div class="text-body-small text-medium-emphasis">
          {{ t('navigation.infrastructureManagement.catenaX.edcConfig.defaultProviderHint') }}
        </div>
      </div>
    </div>

    <v-alert
      v-if="partners.length === 0"
      class="mb-3"
      density="compact"
      :text="t('navigation.infrastructureManagement.catenaX.edcConfig.noPartners')"
      type="info"
      variant="outlined"
    />

    <v-radio-group
      v-else
      v-model="defaultPartnerIdModel"
      class="mb-0"
      hide-details
    >
      <v-list border class="rounded-lg pa-0" lines="three">
        <template v-for="(partner, index) in partners" :key="partner.id">
          <v-list-item
            :aria-label="t('navigation.infrastructureManagement.catenaX.edcConfig.aria.useAsDefaultPartner', { name: partner.name || partner.counterPartyId })"
            class="py-2"
            @click="defaultPartnerIdModel = partner.id"
          >
            <template #prepend>
              <v-radio
                :aria-label="t('navigation.infrastructureManagement.catenaX.edcConfig.aria.useAsDefault', { name: partner.name || partner.counterPartyId })"
                :value="partner.id"
                @click.stop
              />
            </template>

            <v-list-item-title class="d-flex align-center flex-wrap ga-2">
              <span>{{ partner.name || partner.counterPartyId }}</span>

              <v-chip
                v-if="partner.id === defaultPartnerIdModel"
                color="primary"
                size="x-small"
              >
                {{ t('navigation.infrastructure.default') }}
              </v-chip>
            </v-list-item-title>

            <v-list-item-subtitle class="text-break opacity-100">
              {{ partner.counterPartyId }}
            </v-list-item-subtitle>

            <v-list-item-subtitle class="text-break">
              {{ partner.counterPartyAddress }}
            </v-list-item-subtitle>

            <template #append>
              <v-tooltip :text="t('navigation.infrastructureManagement.catenaX.edcConfig.action.editPartner')">
                <template #activator="{ props: tooltipProps }">
                  <v-btn
                    v-bind="tooltipProps"
                    :aria-label="t('navigation.infrastructureManagement.catenaX.edcConfig.aria.editPartner', { name: partner.name || partner.counterPartyId })"
                    icon="mdi-pencil-outline"
                    size="small"
                    variant="text"
                    @click.stop="openEditPartner(partner)"
                  />
                </template>
              </v-tooltip>

              <v-tooltip :text="t('navigation.infrastructureManagement.catenaX.edcConfig.action.deletePartner')">
                <template #activator="{ props: tooltipProps }">
                  <v-btn
                    v-bind="tooltipProps"
                    :aria-label="t('navigation.infrastructureManagement.catenaX.edcConfig.aria.deletePartner', { name: partner.name || partner.counterPartyId })"
                    icon="mdi-delete-outline"
                    size="small"
                    variant="text"
                    @click.stop="requestPartnerDelete(partner)"
                  />
                </template>
              </v-tooltip>
            </template>
          </v-list-item>

          <v-divider v-if="index < partners.length - 1" />
        </template>
      </v-list>
    </v-radio-group>

    <v-btn
      block
      class="mt-3 text-buttonText"
      color="primary"
      prepend-icon="mdi-plus"
      :text="t('navigation.infrastructureManagement.catenaX.edcConfig.action.addPartner')"
      variant="flat"
      @click="openAddPartner"
    />

    <CatenaXPartnerDialog
      v-model="partnerDialogOpen"
      :allow-default="!partnerToEdit"
      :default-partner-id="defaultPartnerIdModel"
      :existing-partners="partners"
      :partner="partnerToEdit"
      :title="partnerToEdit
        ? t('navigation.infrastructureManagement.catenaX.edcConfig.editTitle')
        : t('navigation.infrastructureManagement.catenaX.edcConfig.addTitle')"
      @save="savePartner"
    />

    <v-dialog v-model="deleteDialogOpen" max-width="480">
      <v-card rounded="lg">
        <v-card-title>{{ t('navigation.infrastructureManagement.catenaX.edcConfig.delete.title') }}</v-card-title>

        <v-card-text>
          <div>
            {{ t('navigation.infrastructureManagement.catenaX.edcConfig.delete.confirmation', {
              name: partnerToDelete?.name || partnerToDelete?.counterPartyId,
            }) }}
          </div>

          <div v-if="replacementDefaultPartner" class="mt-2 text-medium-emphasis">
            {{ t('navigation.infrastructureManagement.catenaX.edcConfig.delete.replacementDefault', {
              name: replacementDefaultPartner.name || replacementDefaultPartner.counterPartyId,
            }) }}
          </div>

          <div v-else-if="deletingFinalDefaultPartner" class="mt-2 text-medium-emphasis">
            {{ t('navigation.infrastructureManagement.catenaX.edcConfig.delete.noDefaultRemaining') }}
          </div>
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn :text="t('common.action.cancel')" @click="deleteDialogOpen = false" />
          <v-btn color="error" :text="t('common.action.delete')" variant="flat" @click="deletePartner" />
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script lang="ts" setup>
  import type { CatenaXConfig, CatenaXPartner } from '@/types/Infrastructure'
  import { useI18n } from 'vue-i18n'
  import { normalizeCatenaXPartners } from '@/utils/CatenaXPartnerUtils'

  const { t } = useI18n({ useScope: 'global' })

  const props = defineProps<{
    modelValue?: CatenaXConfig
  }>()

  const emit = defineEmits<{
    'update:model-value': [value: CatenaXConfig | undefined]
  }>()

  const partnerDialogOpen = ref(false)
  const deleteDialogOpen = ref(false)
  const partnerToEdit = ref<CatenaXPartner | null>(null)
  const partnerToDelete = ref<CatenaXPartner | null>(null)

  const partners = computed(() => normalizeCatenaXPartners(props.modelValue?.edc?.partners ?? []))
  const proxyIdModel = computed({
    get: () => props.modelValue?.edc?.proxyId ?? '',
    set: value => emitEdcConfig(partners.value, defaultPartnerIdModel.value, value),
  })
  const defaultPartnerIdModel = computed({
    get: () => props.modelValue?.edc?.defaultPartnerId ?? partners.value[0]?.id ?? '',
    set: value => emitEdcConfig(partners.value, value),
  })
  const replacementDefaultPartner = computed(() => {
    if (!partnerToDelete.value || partnerToDelete.value.id !== defaultPartnerIdModel.value) {
      return null
    }

    return partners.value.find(partner => partner.id !== partnerToDelete.value!.id) ?? null
  })
  const deletingFinalDefaultPartner = computed(() => {
    if (!partnerToDelete.value || partnerToDelete.value.id !== defaultPartnerIdModel.value) {
      return false
    }

    return partners.value.length === 1
  })

  function openAddPartner (): void {
    partnerToEdit.value = null
    partnerDialogOpen.value = true
  }

  function openEditPartner (partner: CatenaXPartner): void {
    partnerToEdit.value = partner
    partnerDialogOpen.value = true
  }

  function savePartner (partner: CatenaXPartner, useAsDefault: boolean): void {
    const updatedPartners = [
      ...partners.value.filter(existingPartner => existingPartner.id !== partner.id),
      partner,
    ]
    const defaultPartnerId = useAsDefault || defaultPartnerIdModel.value === ''
      ? partner.id
      : defaultPartnerIdModel.value
    emitEdcConfig(updatedPartners, defaultPartnerId)
  }

  function requestPartnerDelete (partner: CatenaXPartner): void {
    partnerToDelete.value = partner
    deleteDialogOpen.value = true
  }

  function deletePartner (): void {
    if (!partnerToDelete.value) {
      return
    }

    const updatedPartners = partners.value.filter(partner => partner.id !== partnerToDelete.value!.id)
    const defaultPartnerId = partnerToDelete.value.id === defaultPartnerIdModel.value
      ? updatedPartners[0]?.id ?? ''
      : defaultPartnerIdModel.value
    emitEdcConfig(updatedPartners, defaultPartnerId)
    partnerToDelete.value = null
    deleteDialogOpen.value = false
  }

  function emitEdcConfig (
    updatedPartners: CatenaXPartner[],
    defaultPartnerId: string,
    proxyId = proxyIdModel.value,
  ): void {
    const defaultPartner = updatedPartners.find(partner => partner.id === defaultPartnerId)
    emit('update:model-value', {
      accessMode: props.modelValue?.accessMode ?? 'edc',
      edc: {
        proxyId,
        defaultPartnerId: defaultPartner?.id,
        defaultCounterPartyId: defaultPartner?.counterPartyId,
        defaultCounterPartyAddress: defaultPartner?.counterPartyAddress,
        partners: updatedPartners.length > 0 ? updatedPartners : undefined,
      },
    })
  }
</script>
