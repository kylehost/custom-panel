<?php

return [
  'title' => 'Bazy danych',
  'databasesAllocated' => 'Przydzielono {{length}} z {{limit}} baz danych do tego serwera.',
  'noDatabases' => 'Wygląda na to, że nie masz żadnych baz danych.',
  'databasesBlocked' => 'Nie można tworzyć baz danych dla tego serwera.',

  'name' => 'Nazwa',
  'endpoint' => 'Punkt końcowy',
  'username' => 'Nazwa użytkownika',
  'connectionsFrom' => 'Połączenia z', // Akceptuj połączenia z adresu IP

  'newDatabaseBtn' => 'Nowa baza danych',
  'create' => [
    'title' => 'Utwórz nową bazę danych',

    'name' => 'Nazwa bazy danych',
    'nameDesc' => 'Opisowa nazwa dla twojej instancji bazy danych.',

    'connectionsFromDesc' => 'Skąd połączenia powinny być akceptowane. Zostaw puste, aby zezwolić na połączenia z dowolnego miejsca.',

    'createButton' => 'Utwórz bazę danych',
  ],

  'delete' => [
    'title' => 'Potwierdź usunięcie bazy danych',
    'confirm' => 'Usuń bazę danych',
    'flavorText' => 'Usunięcie bazy danych jest trwałym działaniem, nie można go cofnąć. Trwale usunie bazę danych <1>{{name}}</1> i usunie wszystkie powiązane dane.',

    'confirmName' => 'Potwierdź nazwę bazy danych',
    'confirmNameDesc' => 'Wprowadź nazwę bazy danych, aby potwierdzić usunięcie.',
  ],

  'connDetails' => [
    'title' => 'Szczegóły połączenia z bazą danych',
    'jdbc' => 'Łańcuch połączenia JDBC',
    'close' => 'Zamknij',
    'rotatePassword' => 'Zmień hasło',
  ],
];
