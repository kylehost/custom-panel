<?php

return [
  'title' => 'Pianificazioni',
  'noSchedules' => 'Non ci sono pianificazioni configurate per questo server.',

  'name' => 'Nome',
  'schedule' => 'Pianificazione', // cron schedule

  'minute' => 'Minuto',
  'hour' => 'Ora',
  'dayOfMonth' => 'Giorno del mese',
  'dayMonth' => 'Giorno (mese)',
  'month' => 'Mese',
  'dayOfWeek' => 'Giorno della settimana',
  'dayWeek' => 'Giorno (settimana)',

  'active' => 'Attiva',
  'inactive' => 'Inattiva',
  'processing' => 'In elaborazione...',

  'addNewTask' => 'Aggiungi una nuova attività',
  'delete' => 'Elimina pianificazione',
  'runNow' => 'Esegui pianificazione ora',

  'lastRun' => 'Ultima esecuzione: {{date, datetime}}',
  'lastRunNever' => 'Ultima esecuzione: n/a',

  'nextRun' => 'Prossima esecuzione: {{date, datetime}}',
  'nextRunNever' => 'Prossima esecuzione: n/a',

  'tasks' => [
    'command' => 'Invia comando',
    'power' => 'Invia azione di alimentazione',
    'backup' => 'Crea backup',
    'unknown' => 'Azione sconosciuta',

    'backupIgnoring' => 'Ignora file e cartelle:',

    'continueOnFailure' => 'Continua in caso di errore',
    'delay' => '{{task.timeOffset}} secondi dopo', // seconds

    'edit' => 'Modifica attività pianificata',
    'delete' => 'Elimina attività pianificata',

    'deleteDialog' => [
      'title' => 'Conferma eliminazione attività',
      'confirm' => 'Elimina attività',
      'flavorText' => 'Sei sicuro di voler eliminare questa attività? Questa azione non può essere annullata.',
    ],
  ],

  'edit' => [
    'createBtn' => 'Crea pianificazione',
    'editBtn' => 'Modifica pianificazione',

    'createTitle' => 'Crea una pianificazione',
    'editTitle' => 'Modifica pianificazione',

    'name' => 'Nome pianificazione',
    'nameDesc' => 'Un identificativo leggibile per questa pianificazione.',

    'onlyWhenOnline' => 'Solo quando il server è online',
    'onlyWhenOnlineDesc' => 'Esegui questa pianificazione solo quando il server è in esecuzione.',

    'enabled' => 'Pianificazione abilitata',
    'enabledDesc' => 'Questa pianificazione verrà eseguita automaticamente se abilitata.',

    'cronHelper' => "Il sistema di pianificazione utilizza la sintassi Cron per definire le pianificazioni. Se hai bisogno di aiuto per comprendere la sintassi, puoi utilizzare <1>Cron Helper</1>.",

    'save' => 'Salva modifiche',
  ],

  'deleteDialog' => [
    'title' => 'Elimina pianificazione?',
    'confirm' => 'Elimina',
    'flavorText' => 'Tutte le attività verranno rimosse e i processi in esecuzione verranno terminati.',
  ],

  'taskDetails' => [
    'editTitle' => 'Modifica attività',
    'createTitle' => 'Crea un\'attività',

    'timeOffset' => 'Offset temporale (in secondi)',
    'timeOffsetDesc' => 'La quantità di tempo da attendere dopo l\'esecuzione dell\'attività precedente prima di eseguire questa. Se questa è la prima attività di una pianificazione, non verrà applicato.',

    'payload' => 'Payload',
    'power' => [
      'start' => 'Avvia il server',
      'restart' => 'Riavvia il server',
      'stop' => 'Arresta il server',
      'kill' => 'Termina il server',
    ],

    'ignored' => 'File ignorati',
    'ignoredDesc' => 'Opzionale. Includi i file e le cartelle da escludere in questo backup. Per impostazione predefinita, verrà utilizzato il contenuto del file .pteroignore. Se hai raggiunto il limite di backup, il backup più vecchio verrà ruotato.',

    'continueOnFailure' => 'Continua in caso di errore',
    'continueOnFailureDesc' => 'Le attività future verranno eseguite quando questa attività fallisce.',

    'save' => 'Salva modifiche',
    'create' => 'Crea attività',

    'errors' => [
      'payloadReq' => 'È necessario fornire un payload per l\'attività.',
      'timeOffsetType' => 'L\'offset temporale deve essere un numero valido compreso tra 0 e 900.',
      'timeOffsetReq' => 'È necessario fornire un offset temporale.',
      'timeOffsetMin' => 'L\'offset temporale deve essere di almeno 0 secondi.',
      'timeOffsetMax' => 'L\'offset temporale deve essere inferiore a 900 secondi.',

      'backup' => 'Non è possibile creare un\'attività di backup quando il limite di backup del server è impostato su 0.',
    ],
  ],
];
