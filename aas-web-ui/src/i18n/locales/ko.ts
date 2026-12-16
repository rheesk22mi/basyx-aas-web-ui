// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import type { GlobalMessageSchema } from './en'

export const ko: GlobalMessageSchema = {
  backend: {
    cannotReach: '{name}에 연결할 수 없습니다',
    connectServer: '서버 연결',
    connectServerForView: '이 화면에 데이터를 제공할 서버를 연결하세요.',
    connectionSettings: '연결 설정',
    noDataSourceConfigured: '데이터 원본이 설정되지 않았습니다',
    noServerConfigured: '이 화면에 설정된 서버가 없습니다. 관리자에게 문의하세요.',
    retryLater: '서버가 응답하지 않습니다. 나중에 다시 시도하거나 관리자에게 문의하세요.',
    serverCheck: '서버 실행 여부와 URL 및 CORS 설정을 확인하세요.',
    setupGuide: '설정 안내',
  },
  common: {
    action: {
      retry: '다시 시도',
    },
  },
  navigation: {
    aas: {
      create: 'AAS 생성',
      createTooltip: '새 AAS 생성',
      reload: 'AAS 목록 새로고침',
      scanQr: 'QR 코드 스캔',
      search: 'AAS 검색',
      upload: 'AAS 업로드',
      uploadTooltip: 'AAS 파일을 환경에 업로드',
    },
    infrastructure: {
      default: '기본값',
      manage: '인프라 관리',
      select: '인프라 선택',
      title: '인프라',
    },
  },
  settings: {
    language: {
      english: '영어',
      korean: '한국어',
      label: '언어 선택',
      title: '언어',
    },
  },
  submodel: {
    empty: {
      noSelectedAas: '선택된 AAS가 없습니다',
      noSelectedAasDescription: 'Submodel과 Submodel Element를 보려면 AAS를 선택하세요',
      noSelectedElement: '선택된 Submodel 또는 Submodel Element가 없습니다',
      noSelectedElementDescription: '보려는 Submodel 또는 Submodel Element를 선택하세요',
    },
    tree: {
      collapse: 'Submodel 트리 모두 접기',
      create: 'Submodel 생성',
      createFromJson: 'JSON으로 Submodel 생성',
      createFromJsonTooltip: 'JSON에서 새 Submodel 생성',
      createTooltip: '새 Submodel 생성',
      expandSelected: '선택한 요소까지 Submodel 트리 펼치기',
      reload: 'Submodel 트리 새로고침',
      search: 'Submodel/Element 검색',
      title: 'Submodel 트리',
    },
    view: {
      elementDetails: '요소 상세',
      json: 'JSON',
      uml: 'UML',
      visualization: '시각화',
    },
  },
}
