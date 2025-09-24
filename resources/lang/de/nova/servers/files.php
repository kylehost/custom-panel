<?php

return [
  'title' => 'Dateien',

  'newFolder' => 'Neuer Ordner',
  'newFile' => 'Neue Datei',

  'emptyDir' => 'Dieses Verzeichnis scheint leer zu sein.',

  'name' => 'Name',
  'size' => 'Größe',
  'lastModified' => 'Zuletzt geändert am',

  'dropdown' => [
    'rename' => 'Umbenennen',
    'move' => 'Verschieben',
    'permissions' => 'Berechtigungen',
    'copy' => 'Kopieren',
    'unarchive' => 'Entpacken',
    'archive' => 'Packen',
    'download' => 'Herunterladen',
    'delete' => 'Löschen',
  ],

  'massActions' => [
    'archiving' => 'Dateien werden gepackt...',
    'deleting' => 'Dateien werden gelöscht...',
  ],

  'fileUploadStatusTooltip' => '{{count}} Dateien werden hochgeladen, zum Anzeigen klicken',

  'editor' => [
    'title' => 'Datei-Editor',
    'save' => 'Datei speichern',
    'create' => 'Datei erstellen',
    'pteroignore' => 'Sie bearbeiten eine <1>.pteroignore</1>-Datei. Alle hier aufgeführten Dateien oder Verzeichnisse werden von Backups ausgeschlossen. Wildcards werden durch einen Stern (<3>*</3>) unterstützt. Sie können eine vorherige Regel negieren, indem Sie ein Ausrufezeichen (<5>!</5>) voranstellen.',
  ],

  'upload' => [
    'upload' => 'Hochladen',
    'dragDrop' => 'Dateien zum Hochladen hierher ziehen.',
    'folderError' => 'Ordner-Uploads werden derzeit nicht unterstützt.',
  ],

  'dialogs' => [
    'delete' => [
      'titleFile' => 'Datei löschen',
      'titleDir' => 'Verzeichnis löschen',
      'flavorText' => 'Der Inhalt von <1>{{name}}</1> kann nach dem Löschen nicht wiederhergestellt werden.',
      'confirm' => 'Löschen',
    ],

    'massDelete' => [
      'title' => 'Dateien löschen',
      'flavorText_one' => 'Sind Sie sicher, dass Sie eine Datei löschen möchten?',
      'flavorText_few' => 'Sind Sie sicher, dass Sie {{count}} Dateien löschen möchten?',
      'flavorText_many' => 'Sind Sie sicher, dass Sie {{count}} Dateien löschen möchten?',
      'flavorText2' => 'Dies ist eine permanente Aktion und die Dateien können nicht wiederhergestellt werden.',
      'andOthers' => 'und {{count}} weitere...',
    ],

    'chmod' => [
      'title' => 'Berechtigungen aktualisieren',
      'mode' => 'Dateimodus',
      'update' => 'Aktualisieren',
    ],

    'fileUploadList' => [
      'title' => 'Datei-Uploads',
      'description' => 'Die folgenden Dateien werden auf Ihren Server hochgeladen.',
      'cancel' => 'Uploads abbrechen',
      'close' => 'Schließen',
    ],

    'create' => [
      'title' => 'Datei erstellen',
      'name' => 'Dateiname',
      'desc' => 'Geben Sie den Namen ein, unter dem diese Datei gespeichert werden soll.',
      'create' => 'Datei erstellen',
    ],

    'rename' => [
      'title' => 'Datei oder Ordner umbenennen',
      'moveTitle' => 'Datei oder Ordner verschieben',
      'name' => 'Dateiname',
      'moveDesc' => 'Geben Sie den neuen Namen und das Verzeichnis dieser Datei oder dieses Ordners relativ zum aktuellen Verzeichnis ein.',
      'newLocation' => '<0>Neuer Speicherort:</0> {{location}}',
      'move' => 'Verschieben',
      'rename' => 'Umbenennen',
    ],

    'createDir' => [
      'title' => 'Verzeichnis erstellen',
      'createdAs' => '<0>Dieses Verzeichnis wird erstellt als</0> <1>/home/container/<2>{{directory}}</2></1>',
      'create' => 'Erstellen',
    ],
  ],
];
