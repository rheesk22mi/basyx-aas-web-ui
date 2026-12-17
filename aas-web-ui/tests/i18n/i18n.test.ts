// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { afterEach, describe, expect, it } from 'vitest'
import {
  DEFAULT_LOCALE,
  i18n,
  LOCALE_STORAGE_KEY,
  resolveInitialLocale,
  resolveSupportedLocale,
  setLocale,
} from '@/i18n'
import { de } from '@/i18n/locales/de'
import { en } from '@/i18n/locales/en'
import { ko } from '@/i18n/locales/ko'

describe('global i18n', () => {
  afterEach(() => {
    setLocale(DEFAULT_LOCALE)
    window.localStorage.clear()
  })

  it('resolves supported language tags and falls back to English', () => {
    expect(resolveSupportedLocale('ko-KR')).toBe('ko')
    expect(resolveSupportedLocale('en-US')).toBe('en')
    expect(resolveSupportedLocale('de-DE')).toBe('de')
    expect(resolveSupportedLocale('fr-FR')).toBe('en')
    expect(resolveSupportedLocale(null)).toBe('en')
  })

  it('prefers a stored locale over the browser language', () => {
    expect(resolveInitialLocale('en', 'ko-KR')).toBe('en')
    expect(resolveInitialLocale(null, 'ko-KR')).toBe('ko')
    expect(resolveInitialLocale('unsupported', 'de-DE')).toBe('de')
  })

  it('keeps English, German, and Korean message keys aligned', () => {
    expect(messageKeys(de)).toEqual(messageKeys(en))
    expect(messageKeys(ko)).toEqual(messageKeys(en))
  })

  it('provides German language selection messages', () => {
    setLocale('de')

    expect(i18n.global.t('settings.language.label')).toBe('Sprache auswählen')
    expect(i18n.global.t('settings.language.german')).toBe('Deutsch')
    expect(document.documentElement.lang).toBe('de')
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('de')
  })

  it('provides German messages for common navigation', () => {
    setLocale('de')

    expect(i18n.global.t('navigation.aas.create')).toBe('AAS erstellen')
    expect(i18n.global.t('navigation.app.settings')).toBe('Einstellungen')
    expect(i18n.global.t('navigation.mainMenu.aasViewer.title')).toBe('AAS-Viewer')
    expect(i18n.global.t('submodel.tree.create')).toBe('Submodell erstellen')
    expect(i18n.global.t('backend.cannotReach', { name: 'Shared Repo' }))
      .toBe('Shared Repo ist nicht erreichbar')
  })

  it('provides German messages for core navigation dialogs', () => {
    setLocale('de')

    expect(i18n.global.t('navigation.aasInstance.title')).toBe('Instanz aus Typ erstellen')
    expect(i18n.global.t('navigation.deleteAas.title')).toBe('Löschen bestätigen')
    expect(i18n.global.t('navigation.downloadAas.title')).toBe('AAS-Datei herunterladen')
    expect(i18n.global.t('navigation.qrScanner.action.switchCamera')).toBe('Kamera wechseln')
    expect(i18n.global.t('uploadShells.dropzone.title')).toBe('Dateien hierher ziehen und ablegen')
  })

  it('provides German messages for editor forms and help', () => {
    setLocale('de')

    expect(i18n.global.t('editor.aas.title.create')).toBe('Neue AAS erstellen')
    expect(i18n.global.t('editor.submodel.title.create')).toBe('Neues Submodell erstellen')
    expect(i18n.global.t('editor.submodelElement.form.field.displayName')).toBe('Anzeigename')
    expect(i18n.global.t('editor.input.reference.action.removeReference')).toBe('Referenz entfernen')
    expect(i18n.global.t('editor.jsonInsert.feedback.invalidJson')).toBe('Ungültige JSON-Eingabe')
    expect(i18n.global.t('editor.help.idShort')).toContain('Kurzname des Elements')
  })

  it('provides German messages for infrastructure and Catena-X settings', () => {
    setLocale('de')

    expect(i18n.global.t('navigation.infrastructureManagement.editor.addTitle'))
      .toBe('Infrastruktur hinzufügen')
    expect(i18n.global.t('navigation.infrastructureManagement.component.testConnection'))
      .toBe('Verbindung testen')
    expect(i18n.global.t('navigation.infrastructureManagement.security.securityType.none'))
      .toBe('Keine Authentifizierung')
    expect(i18n.global.t('navigation.infrastructureManagement.catenaX.edcConfig.partnersTitle'))
      .toBe('Geschäftspartner')
    expect(i18n.global.t('navigation.infrastructureManagement.catenaX.partnerDialog.field.dspAddress'))
      .toBe('DSP-Adresse der Gegenpartei')
  })

  it('updates translations and the document language together', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.infrastructure.manage')).toBe('인프라 관리')
    expect(document.documentElement.lang).toBe('ko')
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('ko')
  })

  it('provides Korean messages for the AAS editor shell', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.aas.search')).toBe('AAS 검색')
    expect(i18n.global.t('submodel.tree.title')).toBe('Submodel 트리')
    expect(i18n.global.t('submodel.view.elementDetails')).toBe('요소 상세')
    expect(i18n.global.t('backend.cannotReach', { name: 'Shared Repo' }))
      .toBe('Shared Repo에 연결할 수 없습니다')
  })

  it('provides Korean messages for core AAS navigation dialogs', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.aasInstance.title')).toBe('유형에서 인스턴스 생성')
    expect(i18n.global.t('navigation.deleteAas.alsoDeleteSubmodels')).toBe('Submodel도 함께 삭제')
    expect(i18n.global.t('navigation.downloadAas.title')).toBe('AAS 파일 다운로드')
    expect(i18n.global.t('navigation.qrScanner.action.switchCamera')).toBe('카메라 전환')
  })

  it('provides Korean messages for core application navigation', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.app.commandPalette')).toBe('명령 팔레트')
    expect(i18n.global.t('navigation.commandPalette.search')).toBe('검색...')
    expect(i18n.global.t('navigation.infrastructureManagement.editor.addTitle')).toBe('인프라 추가')
    expect(i18n.global.t('navigation.infrastructureManagement.action.testAllConnections')).toBe('모든 연결 테스트')
    expect(i18n.global.t('navigation.infrastructureManagement.validation.required')).toBe('필수 입력 항목입니다')
  })

  it('provides Korean messages for Catena-X partner settings', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.infrastructureManagement.catenaX.edcConfig.partnersTitle'))
      .toBe('비즈니스 파트너')
    expect(i18n.global.t('navigation.infrastructureManagement.catenaX.edcConfig.action.addPartner'))
      .toBe('비즈니스 파트너 추가')
    expect(i18n.global.t('navigation.infrastructureManagement.catenaX.partnerDialog.field.dspAddress'))
      .toBe('Counterparty DSP 주소')
    expect(i18n.global.t('navigation.infrastructureManagement.catenaX.partnerDialog.validation.duplicate'))
      .toBe('이 Counterparty와 DSP 주소는 이미 설정되어 있습니다.')
  })

  it('provides Korean messages for infrastructure subcomponents', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.infrastructureManagement.list.configuredEndpoints', {
      configured: 2,
      total: 3,
    })).toBe('엔드포인트 3개 중 2개 설정됨')
    expect(i18n.global.t('navigation.infrastructureManagement.component.testConnection')).toBe('연결 테스트')
    expect(i18n.global.t('navigation.infrastructureManagement.security.securityType.none')).toBe('인증 없음')
    expect(i18n.global.t('navigation.infrastructureManagement.security.action.loginWithProvider'))
      .toBe('OAuth2 제공자로 로그인')
  })

  it('provides Korean messages for general navigation', () => {
    setLocale('ko')

    expect(i18n.global.t('navigation.mainMenu.aasViewer.title')).toBe('AAS 뷰어')
    expect(i18n.global.t('navigation.autoSync.title')).toBe('자동 동기화')
    expect(i18n.global.t('navigation.theme.system')).toBe('시스템')
    expect(i18n.global.t('navigation.user.status.notAuthenticated')).toBe('인증되지 않음')
    expect(i18n.global.t('navigation.userId.copyFailed'))
      .toBe('복사하지 못했습니다. 사용자 ID를 표시한 후 직접 복사하세요.')
  })

  it('provides Korean messages for the AAS editor form', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.aas.title.create')).toBe('새 AAS 생성')
    expect(i18n.global.t('editor.aas.section.details')).toBe('상세 정보')
    expect(i18n.global.t('editor.aas.field.displayName')).toBe('표시 이름')
    expect(i18n.global.t('editor.help.idShort')).toContain('요소의 짧은 이름')
  })

  it('provides Korean messages for the Submodel editor form', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.submodel.title.create')).toBe('새 Submodel 생성')
    expect(i18n.global.t('editor.submodel.section.administrativeInformation')).toBe('관리 정보')
    expect(i18n.global.t('editor.submodel.field.modellingKind')).toBe('모델링 종류')
    expect(i18n.global.t('editor.submodel.feedback.createFailed')).toBe('Submodel을 생성하지 못했습니다.')
  })

  it('provides Korean messages for Submodel Element type selection', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.submodelElement.typeSelection.title')).toBe('새 Submodel Element 생성')
    expect(i18n.global.t('editor.submodelElement.typeSelection.field.type')).toBe('Submodel Element 유형 선택')
    expect(i18n.global.t('common.action.next')).toBe('다음')
  })

  it('provides Korean messages for the Submodel Element detail form', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.submodelElement.form.title.create', { type: 'Property' })).toBe('Property 생성')
    expect(i18n.global.t('editor.submodelElement.form.section.details')).toBe('상세 정보')
    expect(i18n.global.t('editor.submodelElement.form.field.contentType')).toBe('콘텐츠 유형')
    expect(i18n.global.t('editor.submodelElement.form.operationCount.inoutput')).toBe('입출력')
    expect(i18n.global.t('editor.submodelElement.form.feedback.idShortRequired')).toBe('IdShort는 필수입니다.')
    expect(i18n.global.t('editor.submodelElement.form.section.options')).toBe('옵션')
    expect(i18n.global.t('editor.submodelElement.form.field.reference')).toBe('참조')
    expect(i18n.global.t('editor.submodelElement.form.placeholder.enterValue')).toBe('값을 입력하세요')
  })

  it('provides Korean messages for JSON insertion', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.jsonInsert.title', { type: 'Submodel' })).toBe('JSON으로 Submodel 생성')
    expect(i18n.global.t('editor.jsonInsert.feedback.invalidJson')).toBe('올바른 JSON을 입력하세요')
    expect(i18n.global.t('editor.jsonInsert.feedback.elementCreateFailed')).toBe('Submodel Element를 생성하지 못했습니다.')
    expect(i18n.global.t('editor.jsonInsert.feedback.incompatibleChildType', { type: 'Operation' }))
      .toBe('Operation 유형은 이 상위 요소에 추가할 수 없습니다.')
    expect(i18n.global.t('editor.jsonInsert.operationVariable.title', { direction: '입력' }))
      .toBe('JSON으로 입력 Operation 변수 추가')
    expect(i18n.global.t('editor.jsonInsert.operationOwned.add')).toBe('Submodel Element 추가')
  })

  it('provides Korean messages for common editor dialogs', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.delete.title')).toBe('삭제 확인')
    expect(i18n.global.t('editor.delete.identifier.listIndex')).toBe('목록 인덱스')
    expect(i18n.global.t('editor.submodelConversion.title')).toBe('Submodel을 인스턴스로 변환')
    expect(i18n.global.t('editor.submodelConversion.feedback.convertedMany', { count: 3 }))
      .toBe('Submodel을 인스턴스로 변환하고 템플릿 한정자 3개를 제거했습니다.')
  })

  it('provides Korean messages for shared select and reference inputs', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.input.select.option.notApplicable')).toBe('해당 없음')
    expect(i18n.global.t('editor.input.select.option.coManagedEntity')).toBe('공동 관리 Entity')
    expect(i18n.global.t('editor.input.reference.field.referenceType')).toBe('참조 유형')
    expect(i18n.global.t('editor.input.reference.action.removeReference')).toBe('참조 제거')
  })

  it('provides Korean messages for the remaining shared editor inputs', () => {
    setLocale('ko')

    expect(i18n.global.t('editor.input.range.min')).toBe('최솟값')
    expect(i18n.global.t('editor.input.qualifier.action.add')).toBe('Qualifier 추가')
    expect(i18n.global.t('editor.input.embeddedDataSpecification.action.add')).toBe('내장 데이터 명세 추가')
    expect(i18n.global.t('editor.input.file.placeholder.contentType')).toBe('콘텐츠 유형을 선택하거나 입력하세요')
    expect(i18n.global.t('editor.input.blob.feedback.tooLarge', { size: '2 MB' }))
      .toBe('Blob 내용이 너무 커서 안전하게 표시할 수 없습니다(2 MB).')
    expect(i18n.global.t('editor.input.resource.feedback.imageNotFound'))
      .toBe('지정한 경로에서 이미지를 찾을 수 없습니다.')
  })
})

function messageKeys (messages: object, prefix = ''): string[] {
  return Object.entries(messages)
    .flatMap(([key, value]) => {
      const path = prefix ? `${prefix}.${key}` : key
      return typeof value === 'object' && value !== null
        ? messageKeys(value, path)
        : [path]
    })
    .toSorted()
}
