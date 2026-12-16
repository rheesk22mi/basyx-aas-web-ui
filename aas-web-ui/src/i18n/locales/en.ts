// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

export const en = {
  backend: {
    cannotReach: 'Cannot reach {name}',
    connectServer: 'Connect server',
    connectServerForView: 'Connect a server that provides data for this view.',
    connectionSettings: 'Connection settings',
    noDataSourceConfigured: 'No data source configured',
    noServerConfigured: 'No server is configured for this view. Contact your administrator.',
    retryLater: 'The server is not responding. Retry later or contact your administrator.',
    serverCheck: 'Check that the server is running and that its URL and CORS settings are correct.',
    setupGuide: 'Setup guide',
  },
  common: {
    action: {
      retry: 'Retry',
    },
  },
  navigation: {
    aas: {
      create: 'Create AAS',
      createTooltip: 'Create a new AAS',
      reload: 'Reload AAS List',
      scanQr: 'Scan QR Code',
      search: 'Search AAS',
      upload: 'Upload AAS',
      uploadTooltip: 'Upload AAS File to Environment',
    },
    infrastructure: {
      default: 'Default',
      manage: 'Manage Infrastructures',
      select: 'Select Infrastructure',
      title: 'Infrastructures',
    },
  },
  settings: {
    language: {
      english: 'English',
      korean: 'Korean',
      label: 'Select Language',
      title: 'Language',
    },
  },
  submodel: {
    empty: {
      noSelectedAas: 'No selected AAS',
      noSelectedAasDescription: 'Select an AAS to view its Submodels and Submodel Elements',
      noSelectedElement: 'No selected Submodel / Submodel Element',
      noSelectedElementDescription: 'Select a Submodel / Submodel Element to view',
    },
    tree: {
      collapse: 'Collapse Submodel trees',
      create: 'Create Submodel',
      createFromJson: 'Submodel from JSON',
      createFromJsonTooltip: 'Create a new Submodel from JSON',
      createTooltip: 'Create a new Submodel',
      expandSelected: 'Expand Submodel tree with selected element',
      reload: 'Reload Submodel tree',
      search: 'Search SM/SME',
      title: 'Submodel tree',
    },
    view: {
      elementDetails: 'Element Details',
      json: 'JSON',
      uml: 'UML',
      visualization: 'Visualization',
    },
  },
}

export type GlobalMessageSchema = typeof en
