<?php

return [
  'title' => 'Konsole',

  'power' => [
    'start' => 'Starten',
    'restart' => 'Neustarten',
    'stop' => 'Stoppen',
    'kill' => 'Beenden', // aka force stop

    'force_stop' => 'Prozess Erzwingen',
    'force_stop_flavor_text' => 'Das erzwungene Stoppen eines Servers kann zu Datenverlust führen.',
    'force_stop_continue' => 'Fortfahren',
  ],

  'statuses' => [
    'offline' => 'Offline',
    'starting' => 'Wird gestartet',
    'running' => 'Läuft',
  ],

  'cards' => [
    'address' => 'Adresse',
    'uptime' => 'Uptime',
    'cpu' => 'CPU-Auslastung',
    'memory' => 'RAM', // RAM, not drive/disk/storage
    'disk' => 'Festplatte',
    'network' => 'Netzwerk',
    'network_inbound' => 'Eingehend',
    'network_outbound' => 'Ausgehend',
    'server_id' => 'Server ID',
  ],

  'node_maintenance' => 'Der Knoten, auf dem dieser Server gehostet wird, befindet sich derzeit in Wartung und alle Aktionen sind nicht verfügbar.',
  'installing' => 'Dieser Server wird derzeit installiert und die meisten Aktionen sind nicht verfügbar.',
  'transferring' => 'Dieser Server wird derzeit auf einen anderen Knoten verschoben und alle Aktionen sind nicht verfügbar.',

  'command_input' => 'Befehl eingeben...',
];
