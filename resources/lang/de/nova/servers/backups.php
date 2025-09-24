<?php

return [
  'title' => 'Backups',
  'noBackups' => 'Es scheint, als ob derzeit keine Backups für diesen Server gespeichert sind.',
  'backupsBlocked' => 'Für diesen Server können keine Backups erstellt werden.',
  'backupsCreated' => '{{count}} von {{limit}} Backups wurden für diesen Server erstellt.',

  'name' => 'Name',
  'size' => 'Größe',
  'hash' => 'Hash',

  'createdOn' => 'Erstellt am {{date, datetime}}',

  // shown next to the backup name
  'failed' => 'Fehlgeschlagen',

  'create' => [
    'btn' => 'Backup erstellen',
    'title' => 'Server-Backup erstellen',
    'confirm' => 'Backup starten',

    'nameField' => 'Backup-Name',
    'nameDesc' => 'Wenn angegeben, der Name, der verwendet werden soll, um dieses Backup zu referenzieren.',
    'ignoredField' => 'Ignorierte Dateien und Verzeichnisse',
    'ignoredDesc' => 'Geben Sie die Dateien oder Ordner ein, die beim Generieren dieses Backups ignoriert werden sollen. Lassen Sie das Feld leer, um den Inhalt der Datei .pteroignore im Stammverzeichnis des Serververzeichnisses zu verwenden, falls vorhanden. Wildcard-Matching von Dateien und Ordnern wird unterstützt, zusätzlich zur Negation einer Regel durch Voranstellen eines Ausrufezeichens zum Pfad.',
    'lockedField' => 'Gesperrt',
    'lockedDesc' => 'Verhindert, dass dieses Backup gelöscht wird, bis es explizit entsperrt wird.',
  ],

  // context menu and its items
  'menu' => [
    'download' => 'Herunterladen',
    'restore' => 'Wiederherstellen',
    'unlock' => 'Entsperren',
    'lock' => 'Sperren',
    'delete' => 'Löschen',
  ],

  'unlock' => [
    'title' => '{{name}} entsperren',
    'flavorText' => 'Dieses Backup ist nicht mehr vor automatischen oder versehentlichen Löschungen geschützt.',
  ],

  'restore' => [
    'title' => '{{name}} wiederherstellen',
    'confirm' => 'Wiederherstellen',
    'flavorText' => 'Ihr Server wird gestoppt. Sie können den Stromstatus nicht steuern, auf den Dateimanager zugreifen oder zusätzliche Backups erstellen, bis die Wiederherstellung abgeschlossen ist.',
    'deleteCheckbox' => 'Alle Dateien vor der Wiederherstellung des Backups löschen.',
  ],

  'delete' => [
    'title' => '{{name}} löschen',
    'confirm' => 'Fortfahren',
    'flavorText' => 'Dies ist eine permanente Operation. Das Backup kann nach dem Löschen nicht wiederhergestellt werden.',
  ],
];
