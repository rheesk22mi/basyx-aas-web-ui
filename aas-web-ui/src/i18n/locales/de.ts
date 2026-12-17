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
    aasInstance: {
      action: {
        instantiate: 'AAS instanziieren',
      },
      feedback: {
        aasExists: 'Instanziierung fehlgeschlagen: Eine AAS mit der ID „{id}“ ist bereits vorhanden.',
        assetInformationMissing: 'Die assetInformation der AAS fehlt.',
        convertAasFailed: 'Die AAS konnte bei der Instanziierung nicht konvertiert werden: {error}',
        convertSubmodelFailed: 'Ein Submodell konnte bei der Instanziierung nicht konvertiert werden: {error}',
        failed: 'Instanziierung fehlgeschlagen: {error}',
        fetchAasFailed: 'Die AAS konnte nicht abgerufen werden.',
        fetchSubmodelFailed: 'Das Submodell mit der ID „{id}“ konnte nicht abgerufen werden.',
        submodelExists: 'Instanziierung fehlgeschlagen: Ein Submodell mit der ID „{id}“ ist bereits vorhanden.',
        success: 'AAS erfolgreich instanziiert.',
      },
      idSuffix: 'ID-Suffix',
      selected: 'Sie haben die AAS mit der ID {id} zur Instanziierung ausgewählt.',
      title: 'Instanz aus Typ erstellen',
      validation: {
        idSuffixEmpty: 'Das ID-Suffix darf nicht leer sein.',
        idSuffixRequired: 'Das ID-Suffix ist erforderlich',
      },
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
    deleteAas: {
      alsoDeleteSubmodels: 'Submodelle ebenfalls löschen',
      confirmation: 'Möchten Sie die AAS mit der ID {id} wirklich löschen?',
      feedback: {
        aasDescriptorFailed: 'Der AAS-Deskriptor „{id}“ konnte nicht gelöscht werden.',
        discoveryLinksFailed: 'Die Discovery-Asset-Verknüpfungen für „{id}“ konnten nicht gelöscht werden.',
        submodelDescriptorFailed: 'Der Submodell-Deskriptor „{id}“ konnte nicht gelöscht werden.',
        synchronizationWarning: 'Der Löschvorgang wurde mit Synchronisierungswarnungen abgeschlossen.',
        waitForRequest: 'Warten Sie, bis die aktuelle Anfrage abgeschlossen ist.',
      },
      sharedReferenceWarning: 'Warnung: Wenn andere Shells auf dieselben Submodelle verweisen, werden diese Referenzen nicht gelöscht!',
      title: 'Löschen bestätigen',
    },
    downloadAas: {
      action: {
        download: 'Herunterladen',
      },
      feedback: {
        completedWithWarnings: 'Download mit {count} Warnung(en) abgeschlossen: {warnings}',
        failed: 'Der AAS-Download ist fehlgeschlagen.',
        plainAttachmentsExcluded: 'Einfache Downloads enthalten keine angehängten Dateien.',
      },
      includeConceptDescriptions: 'Concept Descriptions einbeziehen',
      mode: {
        backend: 'Backend-Serialisierung',
        client: 'Clientseitige Paketierung',
      },
      options: 'Optionen',
      selected: 'Sie haben die AAS mit der ID {id} zum Herunterladen ausgewählt.',
      submodelSelection: 'Submodellauswahl',
      title: 'AAS-Datei herunterladen',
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
    qrScanner: {
      action: {
        flashlightOff: 'Taschenlampe ausschalten',
        flashlightOn: 'Taschenlampe einschalten',
        select: 'Auswählen',
        switchCamera: 'Kamera wechseln',
        uploadImage: 'QR-Bild hochladen',
      },
      feedback: {
        cameraInUse: 'Die Kamera wird von einer anderen App verwendet. Schließen Sie andere Apps, die die Kamera verwenden.',
        discoveryNotConfigured: 'Der AAS-Discovery-Dienst ist nicht konfiguriert. Konfigurieren Sie ihn und versuchen Sie es erneut.',
        httpsRequired: 'Für die Kamera ist HTTPS erforderlich. Rufen Sie diese Seite über HTTPS auf.',
        imageScanFailed: 'Der QR-Code konnte nicht aus dem Bild gelesen werden. Versuchen Sie es erneut.',
        lookupFailed: 'Die AAS konnte nicht gesucht werden. Versuchen Sie es erneut.',
        noAasFound: 'Keine AAS für die Asset-ID gefunden: {id}',
        noCamera: 'Auf diesem Gerät wurde keine Kamera gefunden.',
        noCameraUseUpload: 'Keine Kamera gefunden. Verwenden Sie stattdessen die Upload-Funktion.',
        permissionDenied: 'Der Kamerazugriff wurde verweigert. Erlauben Sie den Zugriff und versuchen Sie es erneut.',
        startFailed: 'Die Kamera konnte nicht gestartet werden: {error}. Verwenden Sie stattdessen „QR-Bild hochladen“.',
        unknownError: 'Unbekannter Fehler',
      },
      selection: {
        title: 'AAS auswählen',
      },
      status: {
        initializingCamera: 'Kamera wird initialisiert ...',
        lookingUpAas: 'AAS wird gesucht ...',
      },
      title: 'QR-Code scannen',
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
  uploadShells: {
    action: {
      close: 'Schließen',
      upload: 'Hochladen',
      viewReport: 'Bericht anzeigen',
    },
    dropzone: {
      browse: 'Dateien auswählen',
      divider: 'oder',
      title: 'Dateien hierher ziehen und ablegen',
    },
    mode: {
      client: 'Clientseitiger Import',
      server: 'Server-Upload-Endpunkt',
    },
    options: {
      ignoreDuplicates: 'Duplikate ignorieren',
      title: 'Optionen',
    },
    processing: 'Verarbeitung: {file}',
    report: {
      action: {
        created: 'Erstellt',
        createdOrUpdated: 'Erstellt oder aktualisiert',
        failed: 'Fehlgeschlagen',
        skipped: 'Übersprungen',
        updated: 'Aktualisiert',
      },
      count: {
        created: '{count} erstellt',
        createdOrUpdated: '{count} erstellt oder aktualisiert',
        failed: '{count} fehlgeschlagen',
        skipped: '{count} übersprungen',
        updated: '{count} aktualisiert',
      },
      aasDescriptorFailed: 'Der AAS-Deskriptor „{id}“ konnte nicht erstellt werden.',
      descriptorAasFetchSkipped: 'Die AAS „{id}“ konnte nicht abgerufen werden; die Deskriptorerstellung wird übersprungen.',
      descriptorForAasError: 'Fehler beim Erstellen des Deskriptors für AAS „{id}“: {error}',
      descriptorPayloadError: 'Fehler beim Erstellen eines Deskriptors aus den importierten Daten: {error}',
      discoverySyncFailed: 'Die Discovery-Asset-Verknüpfungen für „{id}“ konnten nicht synchronisiert werden.',
      failedFiles: 'Fehlgeschlagene Dateien:',
      fileImportFailures: '{file}: {count} Objekt(e) konnten nicht importiert werden.',
      manualDescriptorSkipped: 'Die manuelle Deskriptorsynchronisierung wurde übersprungen, da keine Registry verbunden ist.',
      manualDiscoverySkipped: 'Die manuelle Discovery-Synchronisierung wurde übersprungen, da kein AAS-Discovery-Dienst verbunden ist.',
      noAasImported: '{file}: Keine AAS importiert.',
      objects: 'Objekte: {counts}.',
      summaryFailed: '{succeeded} von {total} Datei(en) hochgeladen. {failed} fehlgeschlagen.',
      summarySuccess: '{succeeded} von {total} Datei(en) erfolgreich hochgeladen.',
      summaryWarnings: '{succeeded} von {total} Datei(en) mit Warnungen hochgeladen.',
      submodelDescriptorFailed: 'Der Submodell-Deskriptor „{id}“ konnte nicht erstellt werden.',
      submodelNotFound: 'Das für die Deskriptorerstellung benötigte Submodell „{id}“ wurde nicht gefunden.',
      title: 'Upload-Bericht',
      uploadFailed: 'Der AAS-Upload ist fehlgeschlagen.',
      uploadFailedReason: 'Der Upload ist fehlgeschlagen.',
      unsupportedFileType: '{file}: Nicht unterstützter Dateityp.',
      warnings: 'Warnungen:',
    },
    title: 'Shells hochladen',
    warning: {
      descriptorConnections: 'Die Infrastruktur erfordert eine manuelle Deskriptorsynchronisierung, aber AAS- und Submodell-Registry sind nicht verbunden.',
      discoveryConnection: 'Die Infrastruktur erfordert eine manuelle Discovery-Synchronisierung, aber AAS Discovery ist nicht verbunden.',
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
