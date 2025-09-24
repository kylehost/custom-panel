<?php

return [
  'title' => 'Backup',
  'noBackups' => 'Non ci sono backup attualmente memorizzati per questo server.',
  'backupsBlocked' => 'Non è possibile creare backup per questo server.',
  'backupsCreated' => 'Sono stati creati {{count}} backup su {{limit}} per questo server.',

  'name' => 'Nome',
  'size' => 'Dimensione',
  'hash' => 'Hash',

  'createdOn' => 'Creato il {{date, datetime}}',

  // shown next to the backup name
  'failed' => 'Fallito',

  'create' => [
    'btn' => 'Crea backup',
    'title' => 'Crea backup del server',
    'confirm' => 'Avvia backup',

    'nameField' => 'Nome del backup',
    'nameDesc' => 'Se fornito, il nome che deve essere utilizzato per fare riferimento a questo backup.',
    'ignoredField' => 'File e directory ignorati',
    'ignoredDesc' => 'Inserisci i file o le cartelle da ignorare durante la generazione di questo backup. Lascia vuoto per utilizzare il contenuto del file .pteroignore nella directory principale della directory del server, se presente. È supportata la corrispondenza jolly di file e cartelle, oltre alla negazione di una regola prefissando il percorso con un punto esclamativo.',
    'lockedField' => 'Bloccato',
    'lockedDesc' => 'Impedisce l\'eliminazione di questo backup fino a quando non viene esplicitamente sbloccato.',
  ],

  // context menu and its items
  'menu' => [
    'download' => 'Scarica',
    'restore' => 'Ripristina',
    'unlock' => 'Sblocca',
    'lock' => 'Blocca',
    'delete' => 'Elimina',
  ],

  'unlock' => [
    'title' => 'Sblocca {{name}}',
    'flavorText' => 'Questo backup non sarà più protetto da eliminazioni automatizzate o accidentali.',
  ],

  'restore' => [
    'title' => 'Ripristina {{name}}',
    'confirm' => 'Ripristina',
    'flavorText' => 'Il tuo server verrà arrestato. Non sarai in grado di controllare lo stato di alimentazione, accedere al file manager o creare backup aggiuntivi fino al completamento.',
    'deleteCheckbox' => 'Elimina tutti i file prima di ripristinare il backup.',
  ],

  'delete' => [
    'title' => 'Elimina {{name}}',
    'confirm' => 'Continua',
    'flavorText' => 'Questa è un\'operazione permanente. Il backup non può essere recuperato una volta eliminato.',
  ],
];
