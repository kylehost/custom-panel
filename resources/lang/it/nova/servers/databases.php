<?php

return [
  'title' => 'Database',
  'databasesAllocated' => '{{length}} di {{limit}} database sono stati allocati a questo server.',
  'noDatabases' => 'Sembra che tu non abbia database.',
  'databasesBlocked' => 'Non è possibile creare database per questo server.',

  'name' => 'Nome',
  'endpoint' => 'Endpoint',
  'username' => 'Nome utente',
  'connectionsFrom' => 'Connessioni da', // Accept connections from IP

  'newDatabaseBtn' => 'Nuovo database',
  'create' => [
    'title' => 'Crea nuovo database',

    'name' => 'Nome del database',
    'nameDesc' => 'Un nome descrittivo per la tua istanza di database.',

    'connectionsFromDesc' => 'Da quali indirizzi IP dovrebbero essere consentite le connessioni. Lascia vuoto per consentire connessioni da qualsiasi indirizzo.',

    'createButton' => 'Crea database',
  ],

  'delete' => [
    'title' => 'Conferma eliminazione database',
    'confirm' => 'Elimina database',
    'flavorText' => 'L\'eliminazione di un database è un\'azione permanente e non può essere annullata. Questo eliminerà permanentemente il database <1>{{name}}</1> e rimuoverà tutti i dati associati.',

    'confirmName' => 'Conferma nome database',
    'confirmNameDesc' => 'Inserisci il nome del database per confermare l\'eliminazione.',
  ],

  'connDetails' => [
    'title' => 'Dettagli connessione database',
    'jdbc' => 'Stringa di connessione JDBC',
    'close' => 'Chiudi',
    'rotatePassword' => 'Ruota password',
  ],
];
