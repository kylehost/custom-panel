<?php

return [
  'title' => 'Datenbanken',
  'databasesAllocated' => '{{length}} von {{limit}} Datenbanken wurden diesem Server zugewiesen.',
  'noDatabases' => 'Es scheint, als ob Sie keine Datenbanken haben.',
  'databasesBlocked' => 'Für diesen Server können keine Datenbanken erstellt werden.',

  'name' => 'Name',
  'endpoint' => 'Endpunkt',
  'username' => 'Benutzername',
  'connectionsFrom' => 'Verbindungen von', // Akzeptiere Verbindungen von IP

  'newDatabaseBtn' => 'Neue Datenbank',
  'create' => [
    'title' => 'Neue Datenbank erstellen',

    'name' => 'Datenbankname',
    'nameDesc' => 'Ein beschreibender Name für Ihre Datenbankinstanz.',

    'connectionsFromDesc' => 'Von wo aus Verbindungen erlaubt sein sollen. Lassen Sie das Feld leer, um Verbindungen von überall zu erlauben.',

    'createButton' => 'Datenbank erstellen',
  ],

  'delete' => [
    'title' => 'Datenbanklöschung bestätigen',
    'confirm' => 'Datenbank löschen',
    'flavorText' => 'Das Löschen einer Datenbank ist eine permanente Aktion, die nicht rückgängig gemacht werden kann. Dies löscht die <1>{{name}}</1> Datenbank dauerhaft und entfernt alle zugehörigen Daten.',

    'confirmName' => 'Datenbanknamen bestätigen',
    'confirmNameDesc' => 'Geben Sie den Datenbanknamen ein, um die Löschung zu bestätigen.',
  ],

  'connDetails' => [
    'title' => 'Datenbankverbindungsdetails',
    'jdbc' => 'JDBC-Verbindungszeichenfolge',
    'close' => 'Schließen',
    'rotatePassword' => 'Passwort ändern',
  ],
];
