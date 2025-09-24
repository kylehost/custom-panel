<?php

return [
  // alternatively "Boot settings"
  'title' => 'Impostazioni di avvio',

  'error_oops' => 'Ops!',

  'information' => [
    'title' => 'Informazioni sull\'avvio',
    'description' => "Visualizza il comando di avvio del tuo server.",
    'descriptionWithDocker' => "Visualizza il comando di avvio del tuo server e modifica l'immagine Docker in uso.",

    'command' => 'Comando di avvio',
    'image' => 'Immagine Docker',
    'imageFlavorText' => 'Questa è una funzionalità avanzata che ti permette di selezionare un\'immagine Docker da utilizzare quando esegui questa istanza del server.',
    'customImageSet' => "L'immagine Docker di questo server è stata impostata manualmente da un amministratore e non può essere modificata tramite questa interfaccia.",
  ],

  'variables' => [
    'title' => 'Variabili',
    'description' => "Queste variabili sono utilizzate dalla procedura di installazione del server. Se vuoi applicare le tue modifiche, potresti dover reinstallare il server.",
  ],
];