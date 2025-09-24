<?php

return [
  'title' => 'Ustawienia',

  'rename' => [
    'title' => 'Informacje o serwerze',
    'description' => 'Zmień nazwę i opis serwera w tym miejscu.',

    'nameField' => 'Nazwa',
    'descField' => 'Opis',
    'save' => 'Zapisz',
  ],

  'sftpDetails' => [
    'title' => 'Szczegóły SFTP',
    'description' => 'Możesz użyć aplikacji takich jak Filezilla lub WinSCP do zarządzania plikami serwera bez przeglądarki. Twoje hasło SFTP jest takie samo jak hasło używane do dostępu do panelu.',
    'address' => 'Adres serwera',
    'username' => 'Nazwa użytkownika',
    'launch' => 'Uruchom SFTP',
  ],

  'debug' => [
    'title' => 'Informacje debugowania',
    'description' => 'Te informacje zawierają szczegóły, które mogą być przydatne dla zespołu wsparcia.',
    'node' => 'Węzeł', // a node is the Wings instance that actually hosts the server
    'serverId' => 'ID serwera',
  ],

  'reinstall' => [
    'title' => 'Ponowna instalacja serwera',
    'description' => 'Ponowna instalacja serwera zatrzyma go, a następnie ponownie uruchomi skrypt instalacyjny, który początkowo go skonfigurował. Niektóre pliki mogą zostać usunięte lub zmodyfikowane podczas tego procesu, dlatego przed kontynuowaniem wykonaj kopię zapasową danych.',

    'dialogTitle' => 'Potwierdź ponowną instalację serwera',
    'confirm' => 'Tak, zainstaluj ponownie serwer',
    'flavorText' => 'Serwer zostanie zatrzymany, a niektóre pliki mogą zostać usunięte lub zmodyfikowane podczas tego procesu, czy na pewno chcesz kontynuować?',
  ],
];
