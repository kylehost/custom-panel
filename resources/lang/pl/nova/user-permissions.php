<?php

return [
  'websocket' => [
    'description' => 'Umożliwia użytkownikowi połączenie się z serwerem websocket, dając im dostęp do podglądu wyjścia konsoli i statystyk serwera w czasie rzeczywistym.',
    'keys' => [
      'connect' => 'Umożliwia użytkownikowi połączenie się z instancją websocket serwera w celu strumieniowania konsoli.',
    ],
  ],

  'control' => [
    'description' => 'Uprawnienia kontrolujące możliwość kontrolowania stanu zasilania serwera przez użytkownika lub wysyłania poleceń.',
    'keys' => [
      'console' => 'Umożliwia użytkownikowi wysyłanie poleceń do instancji serwera przez konsolę.',
      'start' => 'Umożliwia użytkownikowi uruchomienie serwera, jeśli jest zatrzymany.',
      'stop' => 'Umożliwia użytkownikowi zatrzymanie serwera, jeśli jest uruchomiony.',
      'restart' => 'Umożliwia użytkownikowi wykonanie ponownego uruchomienia serwera. Pozwala to na uruchomienie serwera, jeśli jest offline, ale nie zatrzymuje go całkowicie.',
    ],
  ],

  'user' => [
    'description' => 'Uprawnienia pozwalające użytkownikowi zarządzać innymi podużytkownikami na serwerze. Nigdy nie będą mogli edytować własnego konta ani przypisywać uprawnień, których sami nie posiadają.',
    'keys' => [
      'create' => 'Umożliwia użytkownikowi tworzenie nowych podużytkowników dla serwera.',
      'read' => 'Umożliwia użytkownikowi przeglądanie podużytkowników i ich uprawnień dla serwera.',
      'update' => 'Umożliwia użytkownikowi modyfikowanie innych podużytkowników.',
      'delete' => 'Umożliwia użytkownikowi usunięcie podużytkownika z serwera.',
    ],
  ],

  'file' => [
    'description' => 'Uprawnienia kontrolujące możliwość modyfikowania systemu plików dla tego serwera.',
    'keys' => [
      'create' => 'Umożliwia użytkownikowi tworzenie dodatkowych plików i folderów za pośrednictwem Panelu lub bezpośredniego przesyłania.',
      'read' => 'Umożliwia użytkownikowi przeglądanie zawartości katalogu, ale nie przeglądanie zawartości ani pobieranie plików.',
      'read-content' => 'Umożliwia użytkownikowi przeglądanie zawartości danego pliku. Pozwoli to również użytkownikowi na pobieranie plików.',
      'update' => 'Umożliwia użytkownikowi aktualizowanie zawartości istniejącego pliku lub katalogu.',
      'delete' => 'Umożliwia użytkownikowi usuwanie plików lub katalogów.',
      'archive' => 'Umożliwia użytkownikowi archiwizowanie zawartości katalogu, a także dekompresję istniejących archiwów w systemie.',
      'sftp' => 'Umożliwia użytkownikowi połączenie się z SFTP i zarządzanie plikami serwera za pomocą innych przypisanych uprawnień do plików.',
    ],
  ],

  'backup' => [
    'description' => 'Uprawnienia kontrolujące możliwość generowania i zarządzania kopiami zapasowymi serwera.',
    'keys' => [
      'create' => 'Umożliwia użytkownikowi tworzenie nowych kopii zapasowych dla tego serwera.',
      'read' => 'Umożliwia użytkownikowi przeglądanie wszystkich kopii zapasowych, które istnieją dla tego serwera.',
      'delete' => 'Umożliwia użytkownikowi usuwanie kopii zapasowych z systemu.',
      'download' => 'Umożliwia użytkownikowi pobranie kopii zapasowej dla serwera. Uwaga: pozwala to użytkownikowi na dostęp do wszystkich plików serwera w kopii zapasowej.',
      'restore' => 'Umożliwia użytkownikowi przywrócenie kopii zapasowej dla serwera. Uwaga: pozwala to użytkownikowi na usunięcie wszystkich plików serwera w tym procesie.',
    ],
  ],

  // Kontroluje uprawnienia do edycji lub przeglądania alokacji serwera.
  'allocation' => [
    'description' => 'Uprawnienia kontrolujące możliwość modyfikowania alokacji portów dla tego serwera.',
    'keys' => [
      'read' => 'Umożliwia użytkownikowi przeglądanie wszystkich alokacji aktualnie przypisanych do tego serwera. Użytkownicy z dowolnego poziomu dostępu do tego serwera mogą zawsze przeglądać alokację podstawową.',
      'create' => 'Umożliwia użytkownikowi przypisanie dodatkowych alokacji do serwera.',
      'update' => 'Umożliwia użytkownikowi zmianę podstawowej alokacji serwera i dodawanie notatek do każdej alokacji.',
      'delete' => 'Umożliwia użytkownikowi usunięcie alokacji z serwera.',
    ],
  ],

  // Kontroluje uprawnienia do edycji lub przeglądania parametrów startowych serwera.
  'startup' => [
    'description' => 'Uprawnienia kontrolujące możliwość przeglądania parametrów startowych tego serwera.',
    'keys' => [
      'read' => 'Umożliwia użytkownikowi przeglądanie zmiennych startowych serwera.',
      'update' => 'Umożliwia użytkownikowi modyfikowanie zmiennych startowych serwera.',
      'docker-image' => 'Umożliwia użytkownikowi modyfikowanie obrazu Docker używanego podczas uruchamiania serwera.',
    ],
  ],

  'database' => [
    'description' => 'Uprawnienia kontrolujące dostęp użytkownika do zarządzania bazą danych dla tego serwera.',
    'keys' => [
      'create' => 'Umożliwia użytkownikowi utworzenie nowej bazy danych dla tego serwera.',
      'read' => 'Umożliwia użytkownikowi przeglądanie bazy danych powiązanej z tym serwerem.',
      'update' => 'Umożliwia użytkownikowi zmianę hasła instancji bazy danych. Jeśli użytkownik nie ma uprawnienia Wyświetl hasło, nie zobaczy zaktualizowanego hasła.',
      'delete' => 'Umożliwia użytkownikowi usunięcie instancji bazy danych z tego serwera.',
      'view_password' => 'Umożliwia użytkownikowi przeglądanie hasła powiązanego z instancją bazy danych dla tego serwera.',
    ],
  ],

  'schedule' => [
    'description' => 'Uprawnienia kontrolujące dostęp użytkownika do zarządzania harmonogramem dla tego serwera.',
    'keys' => [
      'create' => 'Umożliwia użytkownikowi tworzenie nowych harmonogramów dla tego serwera.', // task.create-schedule
      'read' => 'Umożliwia użytkownikowi przeglądanie harmonogramów i zadań z nimi powiązanych dla tego serwera.', // task.view-schedule, task.list-schedules
      'update' => 'Umożliwia użytkownikowi aktualizowanie harmonogramów i zadań harmonogramu dla tego serwera.', // task.edit-schedule, task.queue-schedule, task.toggle-schedule
      'delete' => 'Umożliwia użytkownikowi usuwanie harmonogramów dla tego serwera.', // task.delete-schedule
    ],
  ],

  'settings' => [
    'description' => 'Uprawnienia kontrolujące dostęp użytkownika do ustawień tego serwera.',
    'keys' => [
      'rename' => 'Umożliwia użytkownikowi zmianę nazwy tego serwera i zmianę jego opisu.',
      'reinstall' => 'Umożliwia użytkownikowi uruchomienie ponownej instalacji tego serwera.',
    ],
  ],

  'activity' => [
    'description' => 'Uprawnienia kontrolujące dostęp użytkownika do dzienników aktywności serwera.',
    'keys' => [
      'read' => 'Umożliwia użytkownikowi przeglądanie dzienników aktywności serwera.',
    ],
  ],
];