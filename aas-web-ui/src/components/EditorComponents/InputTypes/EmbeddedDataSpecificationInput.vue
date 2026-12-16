<!--
SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors

SPDX-License-Identifier: MIT
-->

<template>
  <v-sheet
    v-for="(embeddedDataSpecification, index) in embeddedDataSpecificationsValue ?? []"
    :key="index"
    border
    class="mb-4"
    rounded
  >
    <v-card-actions class="bg-cardHeader">
      <div class="ml-2">{{ t('editor.input.embeddedDataSpecification.item', { index: index + 1 }) }}</div>
      <v-spacer />

      <v-btn

        prepend-icon="mdi-delete"
        :text="t('editor.input.embeddedDataSpecification.action.remove')"
        variant="text"
        @click="removeEmbeddedDataSpecification(index)"
      />
    </v-card-actions>

    <v-divider />

    <v-card-text class="pt-7">
      <!-- Data Specification (Reference) -->
      <v-row align="center">
        <v-col class="py-0">
          <ReferenceInput v-model="embeddedDataSpecification.dataSpecification" :label="t('editor.input.embeddedDataSpecification.field.dataSpecification')" />
        </v-col>
      </v-row>
      <!-- Content Type (Currently only IEC 61360 is supported) -->
      <v-row align="center">
        <v-col class="py-0">
          <v-combobox
            auto-select-first
            density="comfortable"
            hide-no-data
            item-title="title"
            item-value="value"
            :items="contentTypeOptions"
            :label="t('editor.input.file.field.contentType')"
            :model-value="getContentType(embeddedDataSpecification)"
            :return-object="false"
            variant="outlined"
            @update:model-value="setContentType(index, $event)"
          />
        </v-col>
      </v-row>
      <!-- IEC 61360 Content -->
      <template v-if="isIec61360Content(embeddedDataSpecification)">
        <!-- Preferred Name -->
        <v-row align="center">
          <v-col class="py-0">
            <MultiLanguageTextInput
              v-model="embeddedDataSpecification.dataSpecificationContent.preferredName"
              :label="t('editor.input.embeddedDataSpecification.field.preferredName')"
              :show-label="true"
              type="preferredNameIec61360"
            />
          </v-col>
        </v-row>
        <!-- Short Name -->
        <v-row align="center">
          <v-col class="py-0">
            <MultiLanguageTextInput
              v-model="embeddedDataSpecification.dataSpecificationContent.shortName"
              :label="t('editor.input.embeddedDataSpecification.field.shortName')"
              :show-label="true"
              type="shortNameIec61360"
            />
          </v-col>
        </v-row>
        <!-- Data Type -->
        <v-row align="center">
          <v-col class="py-0">
            <v-combobox
              auto-select-first
              clearable
              density="comfortable"
              hide-no-data
              item-title="title"
              item-value="value"
              :items="dataTypeIec61360Options"
              :label="t('editor.input.embeddedDataSpecification.field.dataType')"
              :model-value="embeddedDataSpecification.dataSpecificationContent.dataType"
              :return-object="false"
              variant="outlined"
              @update:model-value="setDataType(index, $event)"
            />
          </v-col>
        </v-row>
        <!-- Unit -->
        <v-row align="center">
          <v-col class="py-0">
            <TextInput v-model="embeddedDataSpecification.dataSpecificationContent.unit" :label="t('editor.input.embeddedDataSpecification.field.unit')" />
          </v-col>
        </v-row>
        <!-- Unit ID (Reference) -->
        <v-row align="center">
          <v-col class="py-0">
            <v-divider />

            <v-list-item class="pl-0 pt-0">
              <template #title>
                <div class="text-title-small">{{ t('editor.input.embeddedDataSpecification.field.unitId') }}</div>
              </template>
            </v-list-item>

            <v-btn
              v-if="embeddedDataSpecification.dataSpecificationContent.unitId === null"
              class="mt-1 mb-4"
              color="primary"
              prepend-icon="mdi-plus"
              :text="t('editor.input.embeddedDataSpecification.action.addUnitId')"
              variant="outlined"
              @click="addUnitId(index)"
            />

            <ReferenceInput
              v-else
              v-model="embeddedDataSpecification.dataSpecificationContent.unitId"
              :label="t('editor.input.embeddedDataSpecification.field.unitId')"
              :no-header="true"
            />
          </v-col>
        </v-row>
        <!-- Source of Definition -->
        <v-row align="center">
          <v-col class="py-0">
            <TextInput
              v-model="embeddedDataSpecification.dataSpecificationContent.sourceOfDefinition"
              :label="t('editor.input.embeddedDataSpecification.field.sourceOfDefinition')"
            />
          </v-col>
        </v-row>
        <!-- Symbol -->
        <v-row align="center">
          <v-col class="py-0">
            <TextInput v-model="embeddedDataSpecification.dataSpecificationContent.symbol" :label="t('editor.input.embeddedDataSpecification.field.symbol')" />
          </v-col>
        </v-row>
        <!-- Definition -->
        <v-row align="center">
          <v-col class="py-0">
            <MultiLanguageTextInput
              v-model="embeddedDataSpecification.dataSpecificationContent.definition"
              :label="t('editor.input.embeddedDataSpecification.field.definition')"
              :show-label="true"
              type="definitionIec61360"
            />
          </v-col>
        </v-row>
        <!-- Value Format -->
        <v-row align="center">
          <v-col class="py-0">
            <TextInput
              v-model="embeddedDataSpecification.dataSpecificationContent.valueFormat"
              :label="t('editor.input.embeddedDataSpecification.field.valueFormat')"
            />
          </v-col>
        </v-row>
        <!-- Value -->
        <v-row align="center">
          <v-col class="py-0">
            <TextInput v-model="embeddedDataSpecification.dataSpecificationContent.value" :label="t('common.field.value')" />
          </v-col>
        </v-row>
        <!-- Value List -->
        <v-row align="center">
          <v-col class="py-0">
            <v-divider />

            <v-list-item class="pl-0 pt-0">
              <template #title>
                <div class="text-title-small">{{ t('editor.input.embeddedDataSpecification.field.valueList') }}</div>
              </template>
            </v-list-item>

            <v-btn
              v-if="embeddedDataSpecification.dataSpecificationContent.valueList === null"
              class="mt-1 mb-4"
              color="primary"
              prepend-icon="mdi-plus"
              :text="t('editor.input.embeddedDataSpecification.action.addValueList')"
              variant="outlined"
              @click="initializeValueList(index)"
            />

            <template v-else>
              <v-sheet
                v-for="(valueReferencePair, valueReferencePairIndex) in embeddedDataSpecification
                  .dataSpecificationContent.valueList.valueReferencePairs"
                :key="valueReferencePairIndex"
                border
                class="mb-4"
                rounded
              >
                <v-card-text class="pt-4">
                  <TextInput
                    v-model="valueReferencePair.value"
                    :label="t('common.field.value')"
                    :show-delete-button="true"
                    @click:delete="removeValueReferencePair(index, valueReferencePairIndex)"
                  />

                  <v-row align="center">
                    <v-col class="py-0">
                      <v-btn
                        v-if="valueReferencePair.valueId === null"
                        class="mt-1 mb-4"
                        color="primary"
                        prepend-icon="mdi-plus"
                        :text="t('editor.input.qualifier.action.addValueId')"
                        variant="outlined"
                        @click="
                          addValueReferencePairValueId(index, valueReferencePairIndex)
                        "
                      />

                      <ReferenceInput
                        v-else
                        v-model="valueReferencePair.valueId"
                        :label="t('editor.input.qualifier.field.valueId')"
                        :no-header="true"
                      />
                    </v-col>
                  </v-row>
                </v-card-text>
              </v-sheet>

              <v-btn
                class="mt-1 mb-4"
                color="primary"
                prepend-icon="mdi-plus"
                :text="t('editor.input.embeddedDataSpecification.action.addValuePair')"
                variant="outlined"
                @click="addValueReferencePair(index)"
              />
            </template>
          </v-col>
        </v-row>
        <!-- Level Type -->
        <v-row align="center">
          <v-col class="py-0">
            <v-divider />

            <v-list-item class="pl-0 pt-0">
              <template #title>
                <div class="text-title-small">{{ t('editor.input.embeddedDataSpecification.field.levelType') }}</div>
              </template>
            </v-list-item>

            <v-btn
              v-if="embeddedDataSpecification.dataSpecificationContent.levelType === null"
              class="mt-1 mb-4"
              color="primary"
              prepend-icon="mdi-plus"
              :text="t('editor.input.embeddedDataSpecification.action.addLevelType')"
              variant="outlined"
              @click="initializeLevelType(index)"
            />

            <v-row v-else class="mb-3 mx-n1" no-gutters>
              <v-col class="pa-1" cols="6">
                <v-sheet border class="pl-1" rounded>
                  <v-checkbox
                    v-model="embeddedDataSpecification.dataSpecificationContent.levelType.min"
                    hide-details
                    :label="t('editor.input.embeddedDataSpecification.level.min')"
                  />
                </v-sheet>
              </v-col>

              <v-col class="pa-1" cols="6">
                <v-sheet border class="pl-1" rounded>
                  <v-checkbox
                    v-model="embeddedDataSpecification.dataSpecificationContent.levelType.nom"
                    hide-details
                    :label="t('editor.input.embeddedDataSpecification.level.nom')"
                  />
                </v-sheet>
              </v-col>

              <v-col class="pa-1" cols="6">
                <v-sheet border class="pl-1" rounded>
                  <v-checkbox
                    v-model="embeddedDataSpecification.dataSpecificationContent.levelType.typ"
                    hide-details
                    :label="t('editor.input.embeddedDataSpecification.level.typ')"
                  />
                </v-sheet>
              </v-col>

              <v-col class="pa-1" cols="6">
                <v-sheet border class="pl-1" rounded>
                  <v-checkbox
                    v-model="embeddedDataSpecification.dataSpecificationContent.levelType.max"
                    hide-details
                    :label="t('editor.input.embeddedDataSpecification.level.max')"
                  />
                </v-sheet>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </template>

      <v-alert
        v-else
        class="mt-2"
        :text="t('editor.input.embeddedDataSpecification.feedback.unsupportedContent')"
        type="warning"
        variant="tonal"
      />
    </v-card-text>
  </v-sheet>

  <v-btn
    class="mt-1 mb-4"
    color="primary"
    prepend-icon="mdi-plus"
    :text="t('editor.input.embeddedDataSpecification.action.add')"
    variant="outlined"
    @click="addEmbeddedDataSpecification"
  />
</template>

<script setup lang="ts">
  import { types as aasTypes } from '@aas-core-works/aas-core3.1-typescript'
  import { useI18n } from 'vue-i18n'

  const IEC_61360_DATA_SPEC_IRI = 'https://admin-shell.io/DataSpecificationTemplates/DataSpecificationIEC61360/3/0'

  type SelectOption<T> = {
    title: string
    value: T
  }
  type ComboboxValue<T> = SelectOption<T> | T | string | null
  type ContentType = 'DataSpecificationIec61360' | 'Unsupported'

  const props = defineProps<{
    modelValue: Array<aasTypes.EmbeddedDataSpecification> | null
  }>()

  const emit = defineEmits<{
    (event: 'update:model-value', value: Array<aasTypes.EmbeddedDataSpecification> | null): void
  }>()
  const { t } = useI18n({ useScope: 'global' })

  const embeddedDataSpecificationsValue = ref<Array<aasTypes.EmbeddedDataSpecification> | null>(props.modelValue)

  const contentTypeOptions = [{ title: 'IEC 61360', value: 'DataSpecificationIec61360' }] as const

  const dataTypeIec61360Options = computed(() => {
    return Object.entries(aasTypes.DataTypeIec61360)
      .filter(([, value]) => typeof value === 'number')
      .map(([title, value]) => ({
        title,
        value: value as aasTypes.DataTypeIec61360,
      }))
      .toSorted((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }))
  })

  const allowedContentTypes = new Set(contentTypeOptions.map(option => option.value))
  const allowedDataTypes = computed(() => new Set(dataTypeIec61360Options.value.map(option => option.value)))

  function normalizeComboboxValue<T> (value: ComboboxValue<T>): T | null {
    if (value === null) return null
    if (typeof value === 'object' && 'value' in value) {
      return value.value
    }

    return value as T
  }

  watch(
    embeddedDataSpecificationsValue,
    newValue => {
      emit('update:model-value', newValue)
    },
    { deep: true },
  )

  watch(
    () => props.modelValue,
    newValue => {
      embeddedDataSpecificationsValue.value = newValue
    },
  )

  function createDefaultDataSpecificationReference (): aasTypes.Reference {
    return new aasTypes.Reference(aasTypes.ReferenceTypes.ExternalReference, [
      new aasTypes.Key(aasTypes.KeyTypes.GlobalReference, IEC_61360_DATA_SPEC_IRI),
    ])
  }

  function createDefaultIec61360Content (): aasTypes.DataSpecificationIec61360 {
    return new aasTypes.DataSpecificationIec61360([])
  }

  function addEmbeddedDataSpecification (): void {
    if (embeddedDataSpecificationsValue.value === null) {
      embeddedDataSpecificationsValue.value = []
    }

    embeddedDataSpecificationsValue.value.push(
      new aasTypes.EmbeddedDataSpecification(
        createDefaultDataSpecificationReference(),
        createDefaultIec61360Content(),
      ),
    )
  }

  function removeEmbeddedDataSpecification (index: number): void {
    if (embeddedDataSpecificationsValue.value === null || !embeddedDataSpecificationsValue.value[index]) {
      return
    }

    embeddedDataSpecificationsValue.value.splice(index, 1)
    if (embeddedDataSpecificationsValue.value.length === 0) {
      embeddedDataSpecificationsValue.value = null
    }
  }

  function isIec61360Content (
    embeddedDataSpecification: aasTypes.EmbeddedDataSpecification,
  ): embeddedDataSpecification is aasTypes.EmbeddedDataSpecification & {
    dataSpecificationContent: aasTypes.DataSpecificationIec61360
  } {
    return embeddedDataSpecification.dataSpecificationContent instanceof aasTypes.DataSpecificationIec61360
  }

  function getContentType (embeddedDataSpecification: aasTypes.EmbeddedDataSpecification): ContentType {
    if (isIec61360Content(embeddedDataSpecification)) {
      return 'DataSpecificationIec61360'
    }

    return 'Unsupported'
  }

  function setContentType (index: number, newValue: ComboboxValue<ContentType>): void {
    if (embeddedDataSpecificationsValue.value === null || !embeddedDataSpecificationsValue.value[index]) {
      return
    }

    const contentType = normalizeComboboxValue(newValue)
    if (contentType === null || !allowedContentTypes.has(contentType as 'DataSpecificationIec61360')) {
      return
    }

    if (contentType === 'DataSpecificationIec61360') {
      embeddedDataSpecificationsValue.value[index].dataSpecificationContent = createDefaultIec61360Content()
    }
  }

  function setDataType (index: number, newValue: ComboboxValue<aasTypes.DataTypeIec61360>): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (!embeddedDataSpecification || !isIec61360Content(embeddedDataSpecification)) {
      return
    }

    const dataType = normalizeComboboxValue(newValue)
    if (dataType === null) {
      embeddedDataSpecification.dataSpecificationContent.dataType = null
      return
    }

    if (allowedDataTypes.value.has(dataType)) {
      embeddedDataSpecification.dataSpecificationContent.dataType = dataType
    }
  }

  function addUnitId (index: number): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (!embeddedDataSpecification || !isIec61360Content(embeddedDataSpecification)) {
      return
    }

    embeddedDataSpecification.dataSpecificationContent.unitId = new aasTypes.Reference(
      aasTypes.ReferenceTypes.ExternalReference,
      [new aasTypes.Key(aasTypes.KeyTypes.GlobalReference, '')],
    )
  }

  function initializeValueList (index: number): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (!embeddedDataSpecification || !isIec61360Content(embeddedDataSpecification)) {
      return
    }

    embeddedDataSpecification.dataSpecificationContent.valueList = new aasTypes.ValueList([
      new aasTypes.ValueReferencePair(''),
    ])
  }

  function addValueReferencePair (index: number): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (
      !embeddedDataSpecification
      || !isIec61360Content(embeddedDataSpecification)
      || embeddedDataSpecification.dataSpecificationContent.valueList === null
    ) {
      return
    }

    embeddedDataSpecification.dataSpecificationContent.valueList.valueReferencePairs.push(
      new aasTypes.ValueReferencePair(''),
    )
  }

  function removeValueReferencePair (index: number, valueReferencePairIndex: number): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (
      !embeddedDataSpecification
      || !isIec61360Content(embeddedDataSpecification)
      || embeddedDataSpecification.dataSpecificationContent.valueList === null
    ) {
      return
    }

    embeddedDataSpecification.dataSpecificationContent.valueList.valueReferencePairs.splice(
      valueReferencePairIndex,
      1,
    )
  }

  function addValueReferencePairValueId (index: number, valueReferencePairIndex: number): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (
      !embeddedDataSpecification
      || !isIec61360Content(embeddedDataSpecification)
      || embeddedDataSpecification.dataSpecificationContent.valueList === null
    ) {
      return
    }

    const valueReferencePair
      = embeddedDataSpecification.dataSpecificationContent.valueList.valueReferencePairs[valueReferencePairIndex]
    if (!valueReferencePair) {
      return
    }

    valueReferencePair.valueId = new aasTypes.Reference(aasTypes.ReferenceTypes.ExternalReference, [
      new aasTypes.Key(aasTypes.KeyTypes.GlobalReference, ''),
    ])
  }

  function initializeLevelType (index: number): void {
    const embeddedDataSpecification = embeddedDataSpecificationsValue.value?.[index]
    if (!embeddedDataSpecification || !isIec61360Content(embeddedDataSpecification)) {
      return
    }

    embeddedDataSpecification.dataSpecificationContent.levelType = new aasTypes.LevelType(
      false,
      false,
      false,
      false,
    )
  }
</script>
