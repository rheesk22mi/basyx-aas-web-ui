<!--
SPDX-FileCopyrightText: 2025 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-expansion-panels class="border rounded" :elevation="0">
    <v-expansion-panel>
      <v-expansion-panel-title v-slot="{ expanded }">
        <v-row no-gutters>
          <v-col class="d-flex justify-start align-center" cols="4">
            <v-icon class="mr-2" size="small">mdi-lock</v-icon>
            {{ t('navigation.infrastructureManagement.security.title') }}
          </v-col>

          <v-col class="text-grey" cols="8">
            <v-fade-transition leave-absolute>
              <span v-if="expanded">{{ t('navigation.infrastructureManagement.security.appliesToAll') }}</span>

              <span v-else class="d-flex flex-row align-center">
                <div class="d-flex flex-row align-center">
                  <span class="mr-2">{{ t('navigation.infrastructureManagement.security.type') }}:</span>

                  <v-chip
                    border
                    color="primary"
                    label
                    size="small"
                    variant="tonal"
                  >{{
                    getSecurityTypeLabel(auth.securityType || 'No Authentication')
                  }}</v-chip>
                </div>

                <v-spacer />

                <template v-if="auth.securityType === 'OAuth2'">
                  <span class="mr-3">{{
                    authFlowOptions.find((opt) => opt.value === oAuth2AuthFlow)?.text
                  }}</span>
                </template>
              </span>
            </v-fade-transition>
          </v-col>
        </v-row>
      </v-expansion-panel-title>

      <v-expansion-panel-text>
        <!-- Authentication Type Selection -->
        <v-select
          class="mb-2"
          density="compact"
          item-title="title"
          item-value="value"
          :items="securityTypeOptions"
          :label="t('navigation.infrastructureManagement.security.authenticationType')"
          :model-value="auth.securityType"
          variant="outlined"
          @update:model-value="handleSecurityTypeChange"
        />

        <!-- Basic Auth -->
        <template v-if="auth.securityType === 'Basic Authentication'">
          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.username')"
            :model-value="basicAuthUsername"
            variant="outlined"
            @update:model-value="$emit('update:basic-auth-username', $event)"
          />

          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.password')"
            :model-value="basicAuthPassword"
            type="password"
            variant="outlined"
            @update:model-value="$emit('update:basic-auth-password', $event)"
          />
        </template>

        <!-- Bearer Token -->
        <template v-if="auth.securityType === 'Bearer Token'">
          <v-textarea
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.bearerToken')"
            :model-value="bearerToken"
            rows="3"
            variant="outlined"
            @update:model-value="$emit('update:bearer-token', $event)"
          />
        </template>

        <!-- Custom Header -->
        <template v-if="auth.securityType === 'Custom Header'">
          <v-alert
            class="mb-2"
            density="compact"
            icon="mdi-alert"
            prominent
            type="warning"
            variant="tonal"
          >
            <strong>{{ t('navigation.infrastructureManagement.security.warning.title') }}:</strong>
            {{ t('navigation.infrastructureManagement.security.warning.customHeader') }}
          </v-alert>

          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.customHeaderName')"
            :model-value="customHeaderName"
            placeholder="X-API-KEY"
            :rules="[customHeaderNameRule]"
            variant="outlined"
            @update:model-value="$emit('update:custom-header-name', $event)"
          />

          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.customHeaderValue')"
            :model-value="customHeaderValue"
            :rules="[customHeaderValueRule]"
            type="password"
            variant="outlined"
            @update:model-value="$emit('update:custom-header-value', $event)"
          />
        </template>

        <!-- OAuth2 -->
        <template v-if="auth.securityType === 'OAuth2'">
          <v-select
            class="mb-2"
            density="compact"
            item-title="text"
            item-value="value"
            :items="authFlowOptions"
            :label="t('navigation.infrastructureManagement.security.authFlow')"
            :model-value="oAuth2AuthFlow"
            variant="outlined"
            @update:model-value="$emit('update:o-auth2-auth-flow', $event)"
          />

          <v-alert
            v-if="oAuth2AuthFlow === 'client-credentials'"
            class="mb-2"
            density="compact"
            icon="mdi-alert"
            prominent
            type="warning"
            variant="tonal"
          >
            <strong>{{ t('navigation.infrastructureManagement.security.warning.title') }}:</strong>
            {{ t('navigation.infrastructureManagement.security.warning.clientCredentials') }}
          </v-alert>

          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.oauth2Host')"
            :model-value="oauth2Data.host"
            placeholder="https://oauth.example.com"
            variant="outlined"
            @update:model-value="$emit('update:oauth2-host', $event)"
          />

          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.clientId')"
            :model-value="oauth2Data.clientId"
            variant="outlined"
            @update:model-value="$emit('update:oauth2-client-id', $event)"
          />

          <v-text-field
            v-if="oAuth2AuthFlow === 'client-credentials'"
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.clientSecret')"
            :model-value="oauth2Data.clientSecret"
            type="password"
            variant="outlined"
            @update:model-value="$emit('update:oauth2-client-secret', $event)"
          />

          <v-text-field
            v-if="oAuth2AuthFlow === 'password'"
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.username')"
            :model-value="oauth2Data.username"
            variant="outlined"
            @update:model-value="$emit('update:oauth2-username', $event)"
          />

          <v-text-field
            v-if="oAuth2AuthFlow === 'password'"
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.password')"
            :model-value="oauth2Data.password"
            type="password"
            variant="outlined"
            @update:model-value="$emit('update:oauth2-password', $event)"
          />

          <v-text-field
            class="mb-2"
            density="compact"
            :label="t('navigation.infrastructureManagement.security.scopeOptional')"
            :model-value="oauth2Data.scope"
            variant="outlined"
            @update:model-value="$emit('update:oauth2-scope', $event)"
          />

          <v-row v-if="oAuth2AuthFlow === 'client-credentials'" class="mb-2">
            <v-col>
              <v-btn
                v-if="!oauth2Token"
                block
                color="primary"
                :loading="oauth2Loading"
                variant="tonal"
                @click="$emit('authenticate-oauth2')"
              >
                {{ t('navigation.infrastructureManagement.security.action.authenticate') }}
              </v-btn>

              <v-btn
                v-else
                block
                color="success"
                prepend-icon="mdi-check-circle"
                variant="tonal"
                @click="$emit('authenticate-oauth2')"
              >
                {{ t('navigation.infrastructureManagement.security.action.authenticated') }}
              </v-btn>
            </v-col>
          </v-row>

          <v-row v-if="oAuth2AuthFlow === 'auth-code'" class="mb-2">
            <v-col>
              <v-btn
                block
                color="primary"
                prepend-icon="mdi-login"
                variant="tonal"
                @click="$emit('authenticate-oauth2')"
              >
                {{ t('navigation.infrastructureManagement.security.action.loginWithProvider') }}
              </v-btn>
            </v-col>
          </v-row>
        </template>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<script lang="ts" setup>
  import type { AuthTokenState, InfrastructureAuth } from '@/types/Infrastructure'
  import { useI18n } from 'vue-i18n'
  import { validateCustomHeaderName, validateCustomHeaderValue } from '@/utils/CustomHeaderUtils'

  const { t } = useI18n({ useScope: 'global' })

  // Props
  const props = defineProps<{
    auth: InfrastructureAuth
    securityTypes: string[]
    authFlowOptions: Array<{ text: string, value: string }>
    // Basic Auth
    basicAuthUsername: string
    basicAuthPassword: string
    // Bearer Token
    bearerToken: string
    // Custom Header
    customHeaderName: string
    customHeaderValue: string
    // OAuth2
    oAuth2AuthFlow: string
    oauth2Data: {
      host: string
      clientId: string
      clientSecret: string
      username: string
      password: string
      scope: string
    }
    oauth2Token: AuthTokenState | null
    oauth2Loading: boolean
  }>()

  const securityTypeOptions = computed(() => props.securityTypes.map(value => ({
    title: getSecurityTypeLabel(value),
    value,
  })))

  // Emits
  const emit = defineEmits<{
    'update:security-type': [value: string]
    'update:basic-auth-username': [value: string]
    'update:basic-auth-password': [value: string]
    'update:bearer-token': [value: string]
    'update:custom-header-name': [value: string]
    'update:custom-header-value': [value: string]
    'update:o-auth2-auth-flow': [value: string]
    'update:oauth2-host': [value: string]
    'update:oauth2-client-id': [value: string]
    'update:oauth2-client-secret': [value: string]
    'update:oauth2-username': [value: string]
    'update:oauth2-password': [value: string]
    'update:oauth2-scope': [value: string]
    'authenticate-oauth2': []
  }>()

  function handleSecurityTypeChange (value: string): void {
    emit('update:security-type', value)
  }

  function getSecurityTypeLabel (securityType: string): string {
    const keys: Record<string, string> = {
      'No Authentication': 'none',
      'Basic Authentication': 'basic',
      'Bearer Token': 'bearer',
      'OAuth2': 'oauth2',
      'Custom Header': 'customHeader',
    }
    const key = keys[securityType]
    return key ? t(`navigation.infrastructureManagement.security.securityType.${key}`) : securityType
  }

  function customHeaderNameRule (value: unknown): true | string {
    const result = validateCustomHeaderName(value)
    if (result === true) return true
    return result === 'Enter a custom header name.'
      ? t('navigation.infrastructureManagement.security.validation.headerNameRequired')
      : t('navigation.infrastructureManagement.security.validation.headerNameInvalid')
  }

  function customHeaderValueRule (value: unknown): true | string {
    const result = validateCustomHeaderValue(value)
    if (result === true) return true
    return result === 'Enter a non-empty custom header value as text.'
      ? t('navigation.infrastructureManagement.security.validation.headerValueRequired')
      : t('navigation.infrastructureManagement.security.validation.headerValueInvalid')
  }
</script>
