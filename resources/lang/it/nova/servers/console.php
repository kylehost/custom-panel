<?php

return [
  'title' => 'Console',

  'power' => [
    'start' => 'Avvia',
    'restart' => 'Riavvia',
    'stop' => 'Ferma',
    'kill' => 'Termina', // aka force stop

    'force_stop' => 'Termina Forzatamente il Processo',
    'force_stop_flavor_text' => 'Terminare forzatamente un server può causare corruzione dei dati.',
    'force_stop_continue' => 'Continua',
  ],

  'statuses' => [
    'offline' => 'Offline',
    'starting' => 'In avvio',
    'running' => 'In esecuzione',
  ],

  'cards' => [
    'address' => 'Indirizzo',
    'uptime' => 'Tempo di attività',
    'cpu' => 'Carico CPU',
    'memory' => 'Memoria', // RAM, not drive/disk/storage
    'disk' => 'Disco',
    'network' => 'Rete',
    'network_inbound' => 'In entrata',
    'network_outbound' => 'In uscita',
    'server_id' => 'ID Server',
  ],

  'node_maintenance' => 'Il nodo su cui è ospitato questo server è attualmente in manutenzione e tutte le azioni non sono disponibili.',
  'installing' => 'Questo server è attualmente in fase di installazione e la maggior parte delle azioni non sono disponibili.',
  'transferring' => 'Questo server è attualmente in fase di trasferimento su un altro nodo e tutte le azioni non sono disponibili.',

  'command_input' => 'Inserisci un comando...',
];