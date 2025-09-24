<?php

return [
  // alternatively "Boot settings"
  'title' => 'Ustawienia uruchamiania',

  'error_oops' => 'Ups!',

  'information' => [
    'title' => 'Informacje o uruchamianiu',
    'description' => "Wyświetl polecenie uruchamiania serwera.",
    'descriptionWithDocker' => "Wyświetl polecenie uruchamiania serwera i zmień używany obraz Dockera.",

    'command' => 'Polecenie uruchamiania',
    'image' => 'Obraz Dockera',
    'imageFlavorText' => 'To zaawansowana funkcja pozwalająca na wybranie obrazu Dockera używanego podczas uruchamiania tej instancji serwera.',
    'customImageSet' => "Obraz Dockera dla tego serwera został ustawiony ręcznie przez administratora i nie można go zmienić za pomocą tego interfejsu.",
  ],

  'variables' => [
    'title' => 'Zmienne',
    'description' => "Te zmienne są używane przez procedurę instalacji serwera. Jeśli chcesz zastosować zmiany, być może będziesz musiał ponownie zainstalować serwer.",
  ],
];
