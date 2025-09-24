<?php

return [
  'title' => 'Konsola',

  'power' => [
    'start' => 'Uruchom',
    'restart' => 'Restart',
    'stop' => 'Zatrzymaj',
    'kill' => 'Zakończ', // aka force stop

    'force_stop' => 'Wymuszone Zatrzymanie Procesu',
    'force_stop_flavor_text' => 'Wymuszone zatrzymanie serwera może prowadzić do utraty danych.',
    'force_stop_continue' => 'Kontynuuj',
  ],

  'statuses' => [
    'offline' => 'Offline',
    'starting' => 'Uruchamianie',
    'running' => 'Uruchomiony',
  ],

  'cards' => [
    'address' => 'Adres',
    'uptime' => 'Czas działania',
    'cpu' => 'Obciążenie CPU',
    'memory' => 'Pamięć',
    'disk' => 'Dysk',
    'network' => 'Sieć',
    'network_inbound' => 'Przychodzące',
    'network_outbound' => 'Wychodzące',
    'server_id' => 'ID Serwera',
  ],

  'node_maintenance' => 'Węzeł, na którym hostowany jest ten serwer, jest obecnie w konserwacji i wszystkie operacje są niedostępne.',
  'installing' => 'Ten serwer jest obecnie instalowany i większość operacji jest niedostępna.',
  'transferring' => 'Ten serwer jest obecnie przenoszony na inny węzeł i wszystkie operacje są niedostępne.',

  'command_input' => 'Wprowadź polecenie...',
];
