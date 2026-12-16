<!--
SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-sheet
    v-for="(qualifier, index) in qualifiersValue ?? []"
    :key="index"
    border
    class="mb-4"
    rounded
  >
    <v-card-actions class="bg-cardHeader">
      <div class="ml-2">{{ t('editor.input.qualifier.item', { index: index + 1 }) }}</div>
      <v-spacer />

      <v-btn

        prepend-icon="mdi-delete"
        :text="t('editor.input.qualifier.action.remove')"
        variant="text"
        @click="removeQualifier(index)"
      />
    </v-card-actions>

    <v-divider />

    <v-card-text class="pt-7">
      <v-row align="center">
        <v-col class="py-0">
          <TextInput v-model="qualifier.type" :label="t('editor.input.qualifier.field.type')" />
        </v-col>
      </v-row>

      <v-row align="center">
        <v-col class="py-0">
          <SelectInput v-model="qualifier.valueType" :clearable="false" :label="t('editor.input.qualifier.field.valueType')" type="dataType" />
        </v-col>
      </v-row>

      <v-row align="center">
        <v-col class="py-0">
          <TextInput v-model="qualifier.value" :label="t('common.field.value')" />
        </v-col>
      </v-row>

      <v-row align="center">
        <v-col class="py-0">
          <SelectInput v-model="qualifier.kind" :clearable="true" :label="t('editor.input.qualifier.field.kind')" type="qualifierKind" />
        </v-col>
      </v-row>

      <v-row align="center">
        <v-col class="py-0">
          <v-divider />

          <v-list-item class="pl-0 pt-0">
            <template #title>
              <div class="text-title-small">{{ t('editor.input.qualifier.field.semanticId') }}</div>
            </template>
          </v-list-item>

          <v-btn
            v-if="qualifier.semanticId === null"
            class="mt-1 mb-4"
            color="primary"
            prepend-icon="mdi-plus"
            :text="t('editor.input.qualifier.action.addSemanticId')"
            variant="outlined"
            @click="addSemanticId(index)"
          />

          <ReferenceInput v-else v-model="qualifier.semanticId" :label="t('editor.input.qualifier.field.semanticId')" :no-header="true" />
        </v-col>
      </v-row>

      <v-row align="center">
        <v-col class="py-0">
          <v-divider />

          <v-list-item class="pl-0 pt-0">
            <template #title>
              <div class="text-title-small">{{ t('editor.input.qualifier.field.valueId') }}</div>
            </template>
          </v-list-item>

          <v-btn
            v-if="qualifier.valueId === null"
            class="mt-1 mb-4"
            color="primary"
            prepend-icon="mdi-plus"
            :text="t('editor.input.qualifier.action.addValueId')"
            variant="outlined"
            @click="addValueId(index)"
          />

          <ReferenceInput v-else v-model="qualifier.valueId" :label="t('editor.input.qualifier.field.valueId')" :no-header="true" />
        </v-col>
      </v-row>
    </v-card-text>
  </v-sheet>

  <v-row align="start" class="mt-1 mb-4">
    <v-col class="py-0" cols="9">
      <v-combobox
        v-model="predefinedQualifierIdSelected"
        auto-select-first
        density="comfortable"
        hide-no-data
        :hint="predefinedQualifierSelected?.description"
        item-title="title"
        item-value="id"
        :items="predefinedQualifier"
        :label="t('editor.input.qualifier.label')"
        persistent-hint
        :return-object="false"
        variant="outlined"
      />
    </v-col>

    <v-col class="py-0 d-flex align-end" cols="3">
      <v-btn
        class="mt-1"
        color="primary"
        prepend-icon="mdi-plus"
        :text="t('editor.input.qualifier.action.add')"
        variant="outlined"
        @click="addQualifier"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
  import { types as aasTypes } from '@aas-core-works/aas-core3.1-typescript'
  import { useI18n } from 'vue-i18n'
  import predefinedQualifierJson from '@/assets/Data/predefinedQualifier.json'

  type PredefinedQualifier = {
    id: string
    title: string
    description: string
    qualifier: aasTypes.Qualifier
  }

  const props = defineProps<{
    modelValue: Array<aasTypes.Qualifier> | null
  }>()

  const emit = defineEmits<{
    (event: 'update:model-value', value: Array<aasTypes.Qualifier> | null): void
  }>()
  const { t } = useI18n({ useScope: 'global' })

  const qualifiersValue = ref<Array<aasTypes.Qualifier> | null>(props.modelValue)
  const predefinedQualifier: PredefinedQualifier[] = predefinedQualifierJson
    .map(predefinedQualifier => ({
      id: predefinedQualifier.id,
      title: predefinedQualifier.title,
      description: predefinedQualifier.description,
      qualifier: new aasTypes.Qualifier(
        predefinedQualifier.qualifier.type ?? '',
        aasTypes.DataTypeDefXsd[predefinedQualifier.qualifier.dataType as keyof typeof aasTypes.DataTypeDefXsd],
        new aasTypes.Reference(
          aasTypes.ReferenceTypes[
            predefinedQualifier.qualifier.reference.referenceType as keyof typeof aasTypes.ReferenceTypes
          ],
          predefinedQualifier.qualifier.reference.keys.map(
            key =>
              new aasTypes.Key(aasTypes.KeyTypes[key.keyType as keyof typeof aasTypes.KeyTypes], key.value),
          ),
          null,
        ),
        null,
        aasTypes.QualifierKind[predefinedQualifier.qualifier.kind as keyof typeof aasTypes.QualifierKind],
        predefinedQualifier.qualifier.value ?? null,
        null,
      ),
    }))
    .toSorted((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }))
  const predefinedQualifierIdSelected = ref<string>(predefinedQualifier[0].id)
  const lastValidPredefinedQualifierId = ref(predefinedQualifierIdSelected.value)
  const allowedPredefinedQualifierIds = new Set(predefinedQualifier.map(predefinedQualifier => predefinedQualifier.id))

  watch(predefinedQualifierIdSelected, newValue => {
    if (allowedPredefinedQualifierIds.has(newValue)) {
      lastValidPredefinedQualifierId.value = newValue
      return
    }

    predefinedQualifierIdSelected.value = lastValidPredefinedQualifierId.value
  })

  const predefinedQualifierSelected = computed(() => {
    return (
      predefinedQualifier.find(
        predefinedQualifier => predefinedQualifier.id === predefinedQualifierIdSelected.value,
      ) || null
    )
  })

  watch(
    qualifiersValue,
    newValue => {
      emit('update:model-value', newValue)
    },
    { deep: true },
  )

  watch(
    () => props.modelValue,
    newValue => {
      qualifiersValue.value = newValue
    },
  )

  function addQualifier (): void {
    if (qualifiersValue.value === null) {
      qualifiersValue.value = []
    }

    if (predefinedQualifierSelected.value !== null)
      qualifiersValue.value.push(predefinedQualifierSelected.value.qualifier as aasTypes.Qualifier)
  }

  function removeQualifier (index: number): void {
    if (qualifiersValue.value === null) {
      return
    }

    qualifiersValue.value.splice(index, 1)
    if (qualifiersValue.value.length === 0) {
      qualifiersValue.value = null
    }
  }

  function addSemanticId (index: number): void {
    if (qualifiersValue.value === null || !qualifiersValue.value[index]) {
      return
    }

    qualifiersValue.value[index].semanticId = new aasTypes.Reference(aasTypes.ReferenceTypes.ExternalReference, [
      new aasTypes.Key(aasTypes.KeyTypes.GlobalReference, ''),
    ])
  }

  function addValueId (index: number): void {
    if (qualifiersValue.value === null || !qualifiersValue.value[index]) {
      return
    }

    qualifiersValue.value[index].valueId = new aasTypes.Reference(aasTypes.ReferenceTypes.ExternalReference, [
      new aasTypes.Key(aasTypes.KeyTypes.GlobalReference, ''),
    ])
  }
</script>
