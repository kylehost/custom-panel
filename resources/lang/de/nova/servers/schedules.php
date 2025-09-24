<?php

return [
  'title' => 'Zeitpläne',
  'noSchedules' => 'Für diesen Server sind keine Zeitpläne konfiguriert.',

  'name' => 'Name',
  'schedule' => 'Zeitplan', // cron schedule

  'minute' => 'Minute',
  'hour' => 'Stunde',
  'dayOfMonth' => 'Tag des Monats',
  'dayMonth' => 'Tag (Monat)',
  'month' => 'Monat',
  'dayOfWeek' => 'Wochentag',
  'dayWeek' => 'Tag (Woche)',

  'active' => 'Aktiv',
  'inactive' => 'Inaktiv',
  'processing' => 'Wird bearbeitet...',

  'addNewTask' => 'Neue Aufgabe hinzufügen',
  'delete' => 'Zeitplan löschen',
  'runNow' => 'Zeitplan jetzt ausführen',

  'lastRun' => 'Letzte Ausführung: {{date, datetime}}',
  'lastRunNever' => 'Letzte Ausführung: n/a',

  'nextRun' => 'Nächste Ausführung: {{date, datetime}}',
  'nextRunNever' => 'Nächste Ausführung: n/a',

  'tasks' => [
    'command' => 'Befehl senden',
    'power' => 'Power-Aktion senden',
    'backup' => 'Backup erstellen',
    'unknown' => 'Unbekannte Aktion',

    'backupIgnoring' => 'Dateien und Ordner werden ignoriert:',

    'continueOnFailure' => 'Bei Fehler fortfahren',
    'delay' => '{{task.timeOffset}}s später', // seconds

    'edit' => 'Zeitplanaufgabe bearbeiten',
    'delete' => 'Zeitplanaufgabe löschen',

    'deleteDialog' => [
      'title' => 'Aufgabe löschen bestätigen',
      'confirm' => 'Aufgabe löschen',
      'flavorText' => 'Sind Sie sicher, dass Sie diese Aufgabe löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.',
    ],
  ],

  'edit' => [
    'createBtn' => 'Zeitplan erstellen',
    'editBtn' => 'Zeitplan bearbeiten',

    'createTitle' => 'Zeitplan erstellen',
    'editTitle' => 'Zeitplan bearbeiten',

    'name' => 'Zeitplanname',
    'nameDesc' => 'Eine für Menschen lesbare Kennung für diesen Zeitplan.',

    'onlyWhenOnline' => 'Nur wenn der Server online ist',
    'onlyWhenOnlineDesc' => 'Diese Aufgabe wird nur ausgeführt, wenn der Server ausgeführt wird.',

    'enabled' => 'Zeitplan aktiviert',
    'enabledDesc' => 'Dieser Zeitplan wird automatisch ausgeführt, wenn er aktiviert ist.',

    'cronHelper' => "Das Zeitplansystem verwendet die Cron-Syntax für die Definition von Zeitplänen. Wenn Sie Hilfe zum Verständnis der Syntax benötigen, können Sie <1>Cron Helper</1> verwenden.",

    'save' => 'Änderungen speichern',
  ],

  'deleteDialog' => [
    'title' => 'Zeitplan löschen?',
    'confirm' => 'Löschen',
    'flavorText' => 'Alle Aufgaben werden entfernt und laufende Prozesse werden beendet.',
  ],

  'taskDetails' => [
    'editTitle' => 'Aufgabe bearbeiten',
    'createTitle' => 'Aufgabe erstellen',

    'timeOffset' => 'Zeitversatz (in Sekunden)',
    'timeOffsetDesc' => 'Die Zeit, die gewartet werden soll, nachdem die vorherige Aufgabe ausgeführt wurde, bevor diese ausgeführt wird. Wenn dies die erste Aufgabe in einem Zeitplan ist, wird dies nicht angewendet.',

    'payload' => 'Nutzlast',
    'power' => [
      'start' => 'Server starten',
      'restart' => 'Server neu starten',
      'stop' => 'Server stoppen',
      'kill' => 'Server beenden',
    ],

    'ignored' => 'Ignorierte Dateien',
    'ignoredDesc' => 'Optional. Geben Sie die Dateien und Ordner an, die in diesem Backup ausgeschlossen werden sollen. Standardmäßig werden die Inhalte Ihrer .pteroignore-Datei verwendet. Wenn Sie Ihr Backup-Limit erreicht haben, wird das älteste Backup rotiert.',

    'continueOnFailure' => 'Bei Fehler fortfahren',
    'continueOnFailureDesc' => 'Zukünftige Aufgaben werden ausgeführt, wenn diese Aufgabe fehlschlägt.',

    'save' => 'Änderungen speichern',
    'create' => 'Aufgabe erstellen',

    'errors' => [
      'payloadReq' => 'Eine Aufgaben-Nutzlast muss angegeben werden.',
      'timeOffsetType' => 'Der Zeitversatz muss eine gültige Zahl zwischen 0 und 900 sein.',
      'timeOffsetReq' => 'Ein Zeitversatz muss angegeben werden.',
      'timeOffsetMin' => 'Der Zeitversatz muss mindestens 0 Sekunden betragen.',
      'timeOffsetMax' => 'Der Zeitversatz muss weniger als 900 Sekunden betragen.',

      'backup' => 'Eine Backup-Aufgabe kann nicht erstellt werden, wenn das Backup-Limit des Servers auf 0 gesetzt ist.',
    ],
  ],
];
