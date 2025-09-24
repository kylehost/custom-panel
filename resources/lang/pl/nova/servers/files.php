<?php

return [
  'title' => 'Pliki',

  'newFolder' => 'Nowy folder',
  'newFile' => 'Nowy plik',

  'emptyDir' => 'Ten katalog wydaje się być pusty.',

  'name' => 'Nazwa',
  'size' => 'Rozmiar',
  'lastModified' => 'Ostatnio zmodyfikowano',

  'dropdown' => [
    'rename' => 'Zmień nazwę',
    'move' => 'Przenieś',
    'permissions' => 'Uprawnienia',
    'copy' => 'Kopiuj',
    'unarchive' => 'Rozpakuj',
    'archive' => 'Zapakuj',
    'download' => 'Pobierz',
    'delete' => 'Usuń',
  ],

  'massActions' => [
    'archiving' => 'Archiwizacja plików...',
    'deleting' => 'Usuwanie plików...',
  ],

  'fileUploadStatusTooltip' => '{{count}} plików jest przesyłanych, kliknij aby zobaczyć',

  'editor' => [
    'title' => 'Edytor pliku',
    'save' => 'Zapisz plik',
    'create' => 'Utwórz plik',
    'pteroignore' => 'Edytujesz plik <1>.pteroignore</1>. Wszelkie pliki lub katalogi wymienione tutaj zostaną wykluczone z kopii zapasowych. Możesz użyć symboli wieloznacznych, używając gwiazdki (<3>*</3>). Możesz zanegować poprzednią regułę, dodając wykrzyknik (<5>!</5>).',
  ],

  'upload' => [
    'upload' => 'Prześlij',
    'dragDrop' => 'Przeciągnij i upuść pliki, aby je przesłać.',
    'folderError' => 'Przesyłanie folderów nie jest obecnie obsługiwane.',
  ],

  'dialogs' => [
    'delete' => [
      'titleFile' => 'Usuń plik',
      'titleDir' => 'Usuń katalog',
      'flavorText' => 'Nie będziesz mógł odzyskać zawartości <1>{{name}}</1> po usunięciu.',
      'confirm' => 'Usuń',
    ],

    'massDelete' => [
      'title' => 'Usuń pliki',
      'flavorText_one' => 'Czy na pewno chcesz usunąć 1 plik?',
      'flavorText_few' => 'Czy na pewno chcesz usunąć {{count}} pliki?',
      'flavorText_many' => 'Czy na pewno chcesz usunąć {{count}} plików?',
      'flavorText2' => 'To jest trwała operacja i pliki nie mogą zostać odzyskane.',
      'andOthers_one' => 'i 1 inny...',
      'andOthers_few' => 'i {{count}} inne...',
      'andOthers_many' => 'i {{count}} innych...',
    ],

    'chmod' => [
      'title' => 'Zmień uprawnienia',
      'mode' => 'Tryb pliku',
      'update' => 'Aktualizuj',
    ],

    'fileUploadList' => [
      'title' => 'Przesyłane pliki',
      'description' => 'Następujące pliki są przesyłane na Twój serwer.',
      'cancel' => 'Anuluj przesyłanie',
      'close' => 'Zamknij',
    ],

    'create' => [
      'title' => 'Utwórz plik',
      'name' => 'Nazwa pliku',
      'desc' => 'Wprowadź nazwę, pod którą ten plik powinien zostać zapisany.',
      'create' => 'Utwórz plik',
    ],

    'rename' => [
      'title' => 'Zmień nazwę pliku lub folderu',
      'moveTitle' => 'Przenieś plik lub folder',
      'name' => 'Nazwa pliku',
      'moveDesc' => 'Wprowadź nową nazwę i katalog tego pliku lub folderu, względem bieżącego katalogu.',
      'newLocation' => '<0>Nowa lokalizacja:</0> {{location}}',
      'move' => 'Przenieś',
      'rename' => 'Zmień nazwę',
    ],

    'createDir' => [
      'title' => 'Utwórz katalog',
      'createdAs' => '<0>Ten katalog zostanie utworzony jako</0> <1>/home/container/<2>{{directory}}</2></1>',
      'create' => 'Utwórz',
    ],
  ],
];
