<?php

return [
  'websocket' => [
    'description' => 'Consente all\'utente di connettersi al server websocket, dando loro accesso per visualizzare l\'output della console e le statistiche del server in tempo reale.',
    'keys' => [
      'connect' => 'Consente a un utente di connettersi all\'istanza websocket per un server per trasmettere la console.',
    ],
  ],

  'control' => [
    'description' => 'Permessi che controllano la capacità di un utente di controllare lo stato di alimentazione di un server o di inviare comandi.',
    'keys' => [
      'console' => 'Consente a un utente di inviare comandi all\'istanza del server tramite la console.',
      'start' => 'Consente a un utente di avviare il server se è arrestato.',
      'stop' => 'Consente a un utente di arrestare un server se è in esecuzione.',
      'restart' => 'Consente a un utente di eseguire un riavvio del server. Questo consente loro di avviare il server se è offline, ma non di metterlo in uno stato completamente arrestato.',
    ],
  ],

  'user' => [
    'description' => 'Permessi che consentono a un utente di gestire altri sottoutenti su un server. Non saranno mai in grado di modificare il proprio account o assegnare permessi che non hanno essi stessi.',
    'keys' => [
      'create' => 'Consente a un utente di creare nuovi sottoutenti per il server.',
      'read' => 'Consente all\'utente di visualizzare i sottoutenti e i loro permessi per il server.',
      'update' => 'Consente a un utente di modificare altri sottoutenti.',
      'delete' => 'Consente a un utente di eliminare un sottoutente dal server.',
    ],
  ],

  'file' => [
    'description' => 'Permessi che controllano la capacità di un utente di modificare il filesystem per questo server.',
    'keys' => [
      'create' => 'Consente a un utente di creare file e cartelle aggiuntivi tramite il Pannello o il caricamento diretto.',
      'read' => 'Consente a un utente di visualizzare il contenuto di una directory, ma non di visualizzare il contenuto o scaricare i file.',
      'read-content' => 'Consente a un utente di visualizzare il contenuto di un determinato file. Questo consentirà anche all\'utente di scaricare i file.',
      'update' => 'Consente a un utente di aggiornare il contenuto di un file o di una directory esistente.',
      'delete' => 'Consente a un utente di eliminare file o directory.',
      'archive' => 'Consente a un utente di archiviare il contenuto di una directory e decomprimere gli archivi esistenti sul sistema.',
      'sftp' => 'Consente a un utente di connettersi a SFTP e gestire i file del server utilizzando gli altri permessi di file assegnati.',
    ],
  ],

  'backup' => [
    'description' => 'Permessi che controllano la capacità di un utente di generare e gestire i backup del server.',
    'keys' => [
      'create' => 'Consente a un utente di creare nuovi backup per questo server.',
      'read' => 'Consente a un utente di visualizzare tutti i backup esistenti per questo server.',
      'delete' => 'Consente a un utente di rimuovere i backup dal sistema.',
      'download' => 'Consente a un utente di scaricare un backup per il server. Attenzione: questo consente a un utente di accedere a tutti i file del server nel backup.',
      'restore' => 'Consente a un utente di ripristinare un backup per il server. Attenzione: questo consente all\'utente di eliminare tutti i file del server nel processo.',
    ],
  ],

  // Controls permissions for editing or viewing a server's allocations.
  'allocation' => [
    'description' => 'Permessi che controllano la capacità di un utente di modificare le allocazioni di porta per questo server.',
    'keys' => [
      'read' => 'Consente a un utente di visualizzare tutte le allocazioni attualmente assegnate a questo server. Gli utenti con qualsiasi livello di accesso a questo server possono sempre visualizzare l\'allocazione principale.',
      'create' => 'Consente a un utente di assegnare allocazioni aggiuntive al server.',
      'update' => 'Consente a un utente di modificare l\'allocazione principale del server e allegare note a ciascuna allocazione.',
      'delete' => 'Consente a un utente di eliminare un\'allocazione dal server.',
    ],
  ],

  // Controls permissions for editing or viewing a server's startup parameters.
  'startup' => [
    'description' => 'Permessi che controllano la capacità di un utente di visualizzare i parametri di avvio di questo server.',
    'keys' => [
      'read' => 'Consente a un utente di visualizzare le variabili di avvio per un server.',
      'update' => 'Consente a un utente di modificare le variabili di avvio per il server.',
      'docker-image' => 'Consente a un utente di modificare l\'immagine Docker utilizzata quando si esegue il server.',
    ],
  ],

  'database' => [
    'description' => 'Permessi che controllano l\'accesso di un utente alla gestione del database per questo server.',
    'keys' => [
      'create' => 'Consente a un utente di creare un nuovo database per questo server.',
      'read' => 'Consente a un utente di visualizzare il database associato a questo server.',
      'update' => 'Consente a un utente di ruotare la password su un\'istanza di database. Se l\'utente non dispone del permesso Visualizza password, non vedrà la password aggiornata.',
      'delete' => 'Consente a un utente di rimuovere un\'istanza di database da questo server.',
      'view_password' => 'Consente a un utente di visualizzare la password associata a un\'istanza di database per questo server.',
    ],
  ],

  'schedule' => [
    'description' => 'Permessi che controllano l\'accesso di un utente alla gestione della pianificazione per questo server.',
    'keys' => [
      'create' => 'Consente a un utente di creare nuove pianificazioni per questo server.', // task.create-schedule
      'read' => 'Consente a un utente di visualizzare le pianificazioni e le attività associate per questo server.', // task.view-schedule, task.list-schedules
      'update' => 'Consente a un utente di aggiornare le pianificazioni e le attività di pianificazione per questo server.', // task.edit-schedule, task.queue-schedule, task.toggle-schedule
      'delete' => 'Consente a un utente di eliminare le pianificazioni per questo server.', // task.delete-schedule
    ],
  ],

  'settings' => [
    'description' => 'Permessi che controllano l\'accesso di un utente alle impostazioni per questo server.',
    'keys' => [
      'rename' => 'Consente a un utente di rinominare questo server e modificare la sua descrizione.',
      'reinstall' => 'Consente a un utente di attivare una reinstallazione di questo server.',
    ],
  ],

  'activity' => [
    'description' => 'Permessi che controllano l\'accesso di un utente ai log delle attività del server.',
    'keys' => [
      'read' => 'Consente a un utente di visualizzare i log delle attività per il server.',
    ],
  ],
];
