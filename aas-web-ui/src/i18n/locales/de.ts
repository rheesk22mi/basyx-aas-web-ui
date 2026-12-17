// SPDX-FileCopyrightText: 2026 the Eclipse BaSyx Authors
//
// SPDX-License-Identifier: MIT

import { en } from './en'

type MessageTree = {
  [key: string]: MessageTree | string
}

export const de = mergeMessages(en, {
  backend: {
    cannotReach: '{name} ist nicht erreichbar',
    connectServer: 'Server verbinden',
    connectServerForView: 'Verbinden Sie einen Server, der Daten für diese Ansicht bereitstellt.',
    connectionSettings: 'Verbindungseinstellungen',
    noDataSourceConfigured: 'Keine Datenquelle konfiguriert',
    noServerConfigured: 'Für diese Ansicht ist kein Server konfiguriert. Wenden Sie sich an Ihren Administrator.',
    retryLater: 'Der Server antwortet nicht. Versuchen Sie es später erneut oder wenden Sie sich an Ihren Administrator.',
    serverCheck: 'Prüfen Sie, ob der Server ausgeführt wird und ob URL und CORS-Einstellungen korrekt sind.',
    setupGuide: 'Einrichtungsanleitung',
  },
  common: {
    action: {
      add: 'Hinzufügen',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      generateIri: 'IRI generieren',
      next: 'Weiter',
      retry: 'Erneut versuchen',
      save: 'Speichern',
    },
    field: {
      language: 'Sprache',
      name: 'Name',
      value: 'Wert',
    },
  },
  navigation: {
    aas: {
      create: 'AAS erstellen',
      createTooltip: 'Eine neue AAS erstellen',
      reload: 'AAS-Liste neu laden',
      scanQr: 'QR-Code scannen',
      search: 'AAS durchsuchen',
      upload: 'AAS hochladen',
      uploadTooltip: 'AAS-Datei in die Umgebung hochladen',
    },
    app: {
      aasViewer: 'AAS-Viewer',
      about: 'Über',
      commandPalette: 'Befehlspalette',
      home: 'Startseite',
      homeHint: 'Entfernt die aktuellen Abfrageparameter',
      legalNotice: 'Impressum',
      privacyPolicy: 'Datenschutzerklärung',
      settings: 'Einstellungen',
    },
    autoSync: {
      intervalWarning: 'Vorsicht beim Verkürzen des Intervalls!',
      requestWarning: 'Ein kürzeres Intervall führt zu mehr Anfragen.',
      selectedDataHint: 'Ausgewählte AAS und SM/SME (einschließlich CDs) werden synchronisiert',
      title: 'Automatische Synchronisierung',
      unsyncedHint: 'SM-Liste/-Baum und Visualisierung werden nicht synchronisiert!',
    },
    commandPalette: {
      closeHint: 'zum Schließen',
      search: 'Suchen ...',
    },
    infrastructure: {
      default: 'Standard',
      manage: 'Infrastrukturen verwalten',
      select: 'Infrastruktur auswählen',
      title: 'Infrastrukturen',
    },
    mainMenu: {
      aasEditor: {
        subtitle: 'Asset Administration Shells bearbeiten',
        title: 'AAS-Editor',
      },
      aasViewer: {
        subtitle: 'Asset Administration Shells anzeigen',
        title: 'AAS-Viewer',
      },
      aasVisualizations: {
        subtitle: 'Submodell-Visualisierungen von Asset Administration Shells anzeigen',
        title: 'AAS-SM-Visualisierungen',
      },
      getStarted: 'Erste Schritte',
      submodelEditor: {
        subtitle: 'Submodelle bearbeiten',
        title: 'SM-Editor',
      },
      submodelViewer: {
        subtitle: 'Submodelle anzeigen',
        title: 'SM-Viewer',
      },
      tab: {
        aas: 'AAS',
        modules: 'Module',
        submodel: 'Submodell',
      },
      visualization: {
        subtitle: 'Submodelle/Submodellelemente visualisieren',
        title: 'Visualisierung',
      },
    },
    settingsMenu: {
      version: 'Version',
    },
    statusCheck: {
      title: 'AAS-Statusprüfungen',
    },
    theme: {
      dark: 'Dunkel',
      light: 'Hell',
      system: 'System',
      title: 'Design',
    },
    user: {
      action: {
        login: 'Anmelden',
        logout: 'Abmelden',
      },
      authorizationStatus: 'Autorisierungsstatus',
      menu: 'Benutzermenü',
      status: {
        authenticated: 'Authentifiziert',
        basicActive: 'Basisauthentifizierung aktiv',
        bearerActive: 'Bearer-Token aktiv',
        disabled: 'Authentifizierung deaktiviert',
        notAuthenticated: 'Nicht authentifiziert',
      },
    },
    userId: {
      copied: 'Benutzer-ID kopiert.',
      copy: 'Benutzer-ID kopieren',
      copyFailed: 'Kopieren fehlgeschlagen. Zeigen Sie die Benutzer-ID an, um sie manuell zu kopieren.',
      hide: 'Benutzer-ID ausblenden',
      show: 'Benutzer-ID anzeigen',
      title: 'Benutzer-ID',
    },
  },
  settings: {
    language: {
      english: 'Englisch',
      german: 'Deutsch',
      korean: 'Koreanisch',
      label: 'Sprache auswählen',
      title: 'Sprache',
    },
  },
  submodel: {
    empty: {
      noSelectedAas: 'Keine AAS ausgewählt',
      noSelectedAasDescription: 'Wählen Sie eine AAS aus, um Submodelle und Submodellelemente anzuzeigen',
      noSelectedElement: 'Kein Submodell oder Submodellelement ausgewählt',
      noSelectedElementDescription: 'Wählen Sie das anzuzeigende Submodell oder Submodellelement aus',
    },
    tree: {
      collapse: 'Gesamten Submodellbaum einklappen',
      create: 'Submodell erstellen',
      createFromJson: 'Submodell aus JSON erstellen',
      createFromJsonTooltip: 'Ein neues Submodell aus JSON erstellen',
      createTooltip: 'Ein neues Submodell erstellen',
      expandSelected: 'Submodellbaum bis zum ausgewählten Element aufklappen',
      reload: 'Submodellbaum neu laden',
      search: 'Submodell/Element durchsuchen',
      title: 'Submodellbaum',
    },
    view: {
      elementDetails: 'Elementdetails',
      json: 'JSON',
      uml: 'UML',
      visualization: 'Visualisierung',
    },
  },
}) as typeof en

function mergeMessages (base: MessageTree, overrides: MessageTree): MessageTree {
  return Object.fromEntries(Object.entries(base).map(([key, value]) => {
    const override = overrides[key]
    return [key, isMessageTree(value) && isMessageTree(override)
      ? mergeMessages(value, override)
      : override ?? value]
  }))
}

function isMessageTree (value: MessageTree | string | undefined): value is MessageTree {
  return typeof value === 'object' && value !== null
}
