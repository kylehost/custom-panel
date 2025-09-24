<?php

return [
  'title' => 'Impostazioni',

  'rename' => [
    'title' => 'Informazioni del server',
    'description' => 'Modifica il nome e la descrizione del tuo server qui.',

    'nameField' => 'Nome',
    'descField' => 'Descrizione',
    'save' => 'Salva',
  ],

  'sftpDetails' => [
    'title' => 'Dettagli SFTP',
    'description' => 'Puoi usare applicazioni come Filezilla o WinSCP per gestire i file del tuo server senza il browser. La password SFTP è la stessa che usi per accedere al pannello.',
    'address' => 'Indirizzo del server',
    'username' => 'Nome utente',
    'launch' => 'Apri SFTP',
  ],

  'debug' => [
    'title' => 'Informazioni di debug',
    'description' => 'Queste informazioni contengono dettagli che potrebbero essere utili per il supporto tecnico.',
    'node' => 'Nodo', // a node is the Wings instance that actually hosts the server
    'serverId' => 'ID server',
  ],

  'reinstall' => [
    'title' => 'Reinstalla server',
    'description' => 'Reinstallare il tuo server lo fermerà, e poi rieseguirà lo script di installazione che inizialmente lo ha configurato. Alcuni file potrebbero essere eliminati o modificati durante questo processo, si prega di eseguire il backup dei tuoi dati prima di continuare.',

    'dialogTitle' => 'Conferma reinstallazione server',
    'confirm' => 'Sì, reinstalla server',
    'flavorText' => 'Il tuo server verrà fermato e alcuni file potrebbero essere eliminati o modificati durante questo processo, sei sicuro di voler continuare?',
  ],
];