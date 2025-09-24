<?php

return [
  'title' => 'File',

  'newFolder' => 'Nuova cartella',
  'newFile' => 'Nuovo file',

  'emptyDir' => 'Questa directory sembra essere vuota.',

  'name' => 'Nome',
  'size' => 'Dimensione',
  'lastModified' => 'Ultima modifica',

  'dropdown' => [
    'rename' => 'Rinomina',
    'move' => 'Sposta',
    'permissions' => 'Permessi',
    'copy' => 'Copia',
    'unarchive' => 'Decomprimi',
    'archive' => 'Comprimi',
    'download' => 'Scarica',
    'delete' => 'Elimina',
  ],

  'massActions' => [
    'archiving' => 'Archiviazione file...',
    'deleting' => 'Eliminazione file...',
  ],

  'fileUploadStatusTooltip' => '{{count}} file in caricamento, clicca per visualizzare',

  'editor' => [
    'title' => 'Editor file',
    'save' => 'Salva file',
    'create' => 'Crea file',
    'pteroignore' => 'Stai modificando un file <1>.pteroignore</1>. Qualsiasi file o directory elencato qui sarà escluso dai backup. I caratteri jolly sono supportati utilizzando un asterisco (<3>*</3>). È possibile negare una regola precedente anteponendo un punto esclamativo (<5>!</5>).',
  ],

  'upload' => [
    'upload' => 'Carica',
    'dragDrop' => 'Trascina e rilascia i file da caricare.',
    'folderError' => 'Il caricamento di cartelle non è supportato al momento.',
  ],

  'dialogs' => [
    'delete' => [
      'titleFile' => 'Elimina file',
      'titleDir' => 'Elimina directory',
      'flavorText' => 'Non sarà possibile recuperare il contenuto di <1>{{name}}</1> una volta eliminato.',
      'confirm' => 'Elimina',
    ],

    'massDelete' => [
      'title' => 'Elimina file',
      'flavorText_one' => 'Sei sicuro di voler eliminare {{count}} file?',
      'flavorText_few' => 'Sei sicuro di voler eliminare {{count}} file?',
      'flavorText_many' => 'Sei sicuro di voler eliminare {{count}} file?',
      'flavorText2' => 'Questa è un\'azione permanente e i file non potranno essere recuperati.',
      'andOthers' => 'e altri {{count}}...',
    ],

    'chmod' => [
      'title' => 'Aggiorna permessi',
      'mode' => 'Modalità file',
      'update' => 'Aggiorna',
    ],

    'fileUploadList' => [
      'title' => 'Caricamenti file',
      'description' => 'I seguenti file sono in fase di caricamento sul tuo server.',
      'cancel' => 'Annulla caricamenti',
      'close' => 'Chiudi',
    ],

    'create' => [
      'title' => 'Crea un file',
      'name' => 'Nome file',
      'desc' => 'Inserisci il nome con cui salvare questo file.',
      'create' => 'Crea file',
    ],

    'rename' => [
      'title' => 'Rinomina file o cartella',
      'moveTitle' => 'Sposta file o cartella',
      'name' => 'Nome file',
      'moveDesc' => 'Inserisci il nuovo nome e la directory di questo file o cartella, relativi alla directory corrente.',
      'newLocation' => '<0>Nuova posizione:</0> {{location}}',
      'move' => 'Sposta',
      'rename' => 'Rinomina',
    ],

    'createDir' => [
      'title' => 'Crea directory',
      'createdAs' => '<0>Questa directory sarà creata come</0> <1>/home/container/<2>{{directory}}</2></1>',
      'create' => 'Crea',
    ],
  ],
];
