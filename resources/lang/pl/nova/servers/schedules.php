<?php

return [
  'title' => 'Harmonogramy',
  'noSchedules' => 'Nie skonfigurowano harmonogramów dla tego serwera.',

  'name' => 'Nazwa',
  'schedule' => 'Harmonogram', // cron schedule

  'minute' => 'Minuta',
  'hour' => 'Godzina',
  'dayOfMonth' => 'Dzień miesiąca',
  'dayMonth' => 'Dzień (miesiąc)',
  'month' => 'Miesiąc',
  'dayOfWeek' => 'Dzień tygodnia',
  'dayWeek' => 'Dzień (tydzień)',

  'active' => 'Aktywny',
  'inactive' => 'Nieaktywny',
  'processing' => 'Przetwarzanie...',

  'addNewTask' => 'Dodaj nowe zadanie',
  'delete' => 'Usuń harmonogram',
  'runNow' => 'Uruchom harmonogram teraz',

  'lastRun' => 'Ostatnie uruchomienie: {{date, datetime}}',
  'lastRunNever' => 'Ostatnie uruchomienie: brak',

  'nextRun' => 'Następne uruchomienie: {{date, datetime}}',
  'nextRunNever' => 'Następne uruchomienie: brak',

  'tasks' => [
    'command' => 'Wyślij polecenie',
    'power' => 'Wyślij akcję zasilania',
    'backup' => 'Utwórz kopię zapasową',
    'unknown' => 'Nieznana akcja',

    'backupIgnoring' => 'Ignorowane pliki i foldery:',

    'continueOnFailure' => 'Kontynuuj w przypadku awarii',
    'delay' => '{{task.timeOffset}}s później', // seconds

    'edit' => 'Edytuj zaplanowane zadanie',
    'delete' => 'Usuń zaplanowane zadanie',

    'deleteDialog' => [
      'title' => 'Potwierdź usunięcie zadania',
      'confirm' => 'Usuń zadanie',
      'flavorText' => 'Czy na pewno chcesz usunąć to zadanie? Ta akcja nie może zostać cofnięta.',
    ],
  ],

  'edit' => [
    'createBtn' => 'Utwórz harmonogram',
    'editBtn' => 'Edytuj harmonogram',

    'createTitle' => 'Utwórz harmonogram',
    'editTitle' => 'Edytuj harmonogram',

    'name' => 'Nazwa harmonogramu',
    'nameDesc' => 'Czytelny identyfikator dla tego harmonogramu.',

    'onlyWhenOnline' => 'Tylko gdy serwer jest online',
    'onlyWhenOnlineDesc' => 'Uruchamiaj ten harmonogram tylko wtedy, gdy serwer jest w stanie uruchomionym.',

    'enabled' => 'Harmonogram włączony',
    'enabledDesc' => 'Ten harmonogram zostanie automatycznie uruchomiony, jeśli jest włączony.',

    'cronHelper' => "System harmonogramów używa składni Cron do definiowania harmonogramów. Jeśli potrzebujesz pomocy w zrozumieniu składni, możesz użyć <1>Cron Helper</1>.",

    'save' => 'Zapisz zmiany',
  ],

  'deleteDialog' => [
    'title' => 'Usuń harmonogram?',
    'confirm' => 'Usuń',
    'flavorText' => 'Wszystkie zadania zostaną usunięte, a wszelkie uruchomione procesy zostaną zakończone.',
  ],

  'taskDetails' => [
    'editTitle' => 'Edytuj zadanie',
    'createTitle' => 'Utwórz zadanie',

    'timeOffset' => 'Przesunięcie czasowe (w sekundach)',
    'timeOffsetDesc' => 'Ilość czasu, którą należy odczekać po wykonaniu poprzedniego zadania, zanim to zostanie uruchomione. Jeśli to jest pierwsze zadanie w harmonogramie, to nie zostanie zastosowane.',

    'payload' => 'Ładunek',
    'power' => [
      'start' => 'Uruchom serwer',
      'restart' => 'Uruchom ponownie serwer',
      'stop' => 'Zatrzymaj serwer',
      'kill' => 'Zakończ serwer',
    ],

    'ignored' => 'Ignorowane pliki',
    'ignoredDesc' => 'Opcjonalnie. Uwzględnij pliki i foldery, które mają zostać wykluczone z tej kopii zapasowej. Domyślnie używana będzie zawartość pliku .pteroignore. Jeśli osiągnięto limit kopii zapasowych, najstarsza kopia zapasowa zostanie obrócona.',

    'continueOnFailure' => 'Kontynuuj w przypadku awarii',
    'continueOnFailureDesc' => 'Przyszłe zadania zostaną uruchomione, gdy to zadanie zakończy się niepowodzeniem.',

    'save' => 'Zapisz zmiany',
    'create' => 'Utwórz zadanie',

    'errors' => [
      'payloadReq' => 'Wymagany ładunek zadania.',
      'timeOffsetType' => 'Przesunięcie czasowe musi być poprawną liczbą z zakresu od 0 do 900.',
      'timeOffsetReq' => 'Wymagane przesunięcie czasowe.',
      'timeOffsetMin' => 'Przesunięcie czasowe musi wynosić co najmniej 0 sekund.',
      'timeOffsetMax' => 'Przesunięcie czasowe musi być mniejsze niż 900 sekund.',

      'backup' => 'Nie można utworzyć zadania kopii zapasowej, gdy limit kopii zapasowych serwera jest ustawiony na 0.',
    ],
  ],
];
