<!--
SPDX-FileCopyrightText: 2025 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <div>
    <v-radio-group v-model="selectedDefault" @update:model-value="handleDefaultChange">
      <v-table class="border rounded" density="compact">
        <thead>
          <tr>
            <th class="text-left">{{ t('navigation.infrastructureManagement.list.default') }}</th>
            <th class="text-left">{{ t('navigation.infrastructureManagement.list.name') }}</th>
            <th class="text-left">{{ t('navigation.infrastructureManagement.list.configuration') }}</th>
            <th class="text-right">{{ t('navigation.infrastructureManagement.list.actions') }}</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="infra in infrastructures"
            :key="infra.id"
            :class="{ 'bg-primary-lighten-5': infra.id === selectedInfrastructureId }"
          >
            <td style="width: 80px">
              <v-radio :value="infra.id" />
            </td>

            <td>
              <div class="d-flex align-center">
                {{ infra.name }}
                <v-chip
                  v-if="infra.isDefault"
                  class="ml-2"
                  color="primary"
                  size="x-small"
                >{{ t('navigation.infrastructure.default') }}</v-chip>
              </div>
            </td>

            <td>
              <div class="d-flex flex-column">
                <span class="text-body-small">{{ getTemplateLabel(infra) }}</span>
                <span class="text-body-small opacity-60">{{ getLocalizedInfrastructureSummary(infra) }}</span>
              </div>
            </td>

            <td style="width: 120px">
              <div class="d-flex justify-end">
                <v-btn
                  :aria-label="t('navigation.infrastructureManagement.list.aria.edit', { name: infra.name })"
                  icon="mdi-pencil"
                  size="x-small"
                  variant="plain"
                  @click.stop="$emit('edit', infra)"
                />

                <v-btn
                  :aria-label="t('navigation.infrastructureManagement.list.aria.delete', { name: infra.name })"
                  class="ml-n2 mr-n2"
                  :disabled="infrastructures.length === 1 || infra.isDefault"
                  icon="mdi-delete"
                  size="x-small"
                  variant="plain"
                  @click.stop="$emit('delete', infra)"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-radio-group>

    <v-btn
      block
      class="mt-4 text-buttonText"
      color="primary"
      prepend-icon="mdi-plus"
      :text="t('navigation.infrastructureManagement.list.add')"
      @click="$emit('add')"
    />
  </div>
</template>

<script lang="ts" setup>
  import type { InfrastructureConfig } from '@/types/Infrastructure'
  import { useI18n } from 'vue-i18n'
  import {
    getEndpointFieldsForTemplate,
    getEndpointFieldValue,
    getInfrastructureTemplateDefinition,
  } from '@/utils/InfrastructureUtils'

  const { t } = useI18n({ useScope: 'global' })

  // Props
  const props = defineProps<{
    infrastructures: InfrastructureConfig[]
    selectedInfrastructureId: string | null
    defaultInfrastructureId: string
  }>()

  // Emits
  const emit = defineEmits<{
    'edit': [infrastructure: InfrastructureConfig]
    'delete': [infrastructure: InfrastructureConfig]
    'add': []
    'update:default-infrastructure-id': [id: string]
  }>()

  // Local state
  const selectedDefault = computed({
    get: () => props.defaultInfrastructureId,
    set: (value: string) => emit('update:default-infrastructure-id', value),
  })

  function handleDefaultChange (newDefaultId: string | null): void {
    if (newDefaultId) {
      emit('update:default-infrastructure-id', newDefaultId)
    }
  }

  function getTemplateLabel (infra: InfrastructureConfig): string {
    const template = getInfrastructureTemplateDefinition(infra).value
    return t(`navigation.infrastructureManagement.template.${template}.label`)
  }

  function getLocalizedInfrastructureSummary (infra: InfrastructureConfig): string {
    const endpointFields = getEndpointFieldsForTemplate(infra)
    const configured = endpointFields.filter(
      field => getEndpointFieldValue(infra.components, field).trim() !== '',
    ).length
    return t('navigation.infrastructureManagement.list.configuredEndpoints', {
      configured,
      total: endpointFields.length,
    })
  }
</script>
