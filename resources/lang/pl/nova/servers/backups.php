<?php

return [
  'title' => 'Kopie zapasowe',
  'noBackups' => 'Wygląda na to, że nie ma jeszcze żadnych kopii zapasowych dla tego serwera.',
  'backupsBlocked' => 'Nie można tworzyć kopii zapasowych dla tego serwera.',
  'backupsCreated' => 'Utworzono {{count}} z {{limit}} kopii zapasowych dla tego serwera.',

  'name' => 'Nazwa',
  'size' => 'Rozmiar',
  'hash' => 'Hash',

  'createdOn' => 'Utworzono {{date, datetime}}',

  // shown next to the backup name
  'failed' => 'Niepowodzenie',

  'create' => [
    'btn' => 'Utwórz kopię zapasową',
    'title' => 'Utwórz kopię zapasową serwera',
    'confirm' => 'Rozpocznij tworzenie kopii zapasowej',

    'nameField' => 'Nazwa kopii zapasowej',
    'nameDesc' => 'Jeśli podana, nazwa, która powinna być używana do odwoływania się do tej kopii zapasowej.',
    'ignoredField' => 'Ignorowane pliki i katalogi',
    'ignoredDesc' => 'Wprowadź pliki lub foldery, które mają być ignorowane podczas generowania tej kopii zapasowej. Pozostaw puste, aby użyć zawartości pliku .pteroignore w katalogu głównym katalogu serwera, jeśli istnieje. Obsługiwane jest dopasowywanie plików i folderów za pomocą symboli wieloznacznych, a także negowanie reguły przez dodanie wykrzyknika na początku ścieżki.',
    'lockedField' => 'Zablokowane',
    'lockedDesc' => 'Zapobiega usunięciu tej kopii zapasowej do momentu jej wyraźnego odblokowania.',
  ],

  // context menu and its items
  'menu' => [
    'download' => 'Pobierz',
    'restore' => 'Przywróć',
    'unlock' => 'Odblokuj',
    'lock' => 'Zablokuj',
    'delete' => 'Usuń',
  ],

  'unlock' => [
    'title' => 'Odblokuj {{name}}',
    'flavorText' => 'Ta kopia zapasowa nie będzie już chroniona przed automatycznym lub przypadkowym usunięciem.',
  ],

  'restore' => [
    'title' => 'Przywróć {{name}}',
    'confirm' => 'Przywróć',
    'flavorText' => 'Serwer zostanie zatrzymany. Nie będziesz mógł kontrolować stanu zasilania, uzyskiwać dostępu do menedżera plików ani tworzyć dodatkowych kopii zapasowych do momentu zakończenia procesu.',
    'deleteCheckbox' => 'Usuń wszystkie pliki przed przywróceniem kopii zapasowej.',
  ],

  'delete' => [
    'title' => 'Usuń {{name}}',
    'confirm' => 'Kontynuuj',
    'flavorText' => 'To jest operacja trwała. Kopia zapasowa nie może zostać odzyskana po usunięciu.',
  ],
];
