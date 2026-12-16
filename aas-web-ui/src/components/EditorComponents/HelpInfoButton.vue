<!--
SPDX-FileCopyrightText: 2025 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-tooltip location="right">
    <template #activator="{ props: tooltipProps }">
      <v-btn
        v-bind="tooltipProps"
        icon="mdi-help-circle"
        size="small"
        style="top: -10px"
        variant="plain"
        @click="openHelpLink"
      />
    </template>

    <span style="white-space: pre-line">{{ tooltipContent }}</span>
  </v-tooltip>
</template>

<script lang="ts" setup>
  import { useI18n } from 'vue-i18n'
  import helpLinks from './help-links.json'

  interface Props {
    helpType: string
  }

  const props = defineProps<Props>()

  const helpLinksData = helpLinks as Record<string, string>
  const { t, te } = useI18n({ useScope: 'global' })

  const DEFAULT_HELP_URL = 'https://example.com/help/default'

  const tooltipContent = computed((): string => {
    const key = `editor.help.${props.helpType}`
    return te(key) ? t(key) : helpLinksData[props.helpType] || t('editor.help.unavailable')
  })

  function openHelpLink (): void {
    const url = helpLinksData[props.helpType] || DEFAULT_HELP_URL
    window.open(url, '_blank')
  }
</script>
