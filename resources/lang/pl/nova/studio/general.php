<?php

return [
  'title' => 'Ustawienia ogólne',
  'subtitle' => 'Skonfiguruj Nova według własnych upodobań.',

  'customFooter' => 'Niestandardowa stopka',
  'customFooterFlavorText' => 'Kontroluje, czy stopka strony powinna zawierać niestandardową stopkę.',

  'iconImage' => 'Obraz ikony',
  'iconImageFlavorText' => 'Powinien to być plik PNG. Będzie on również używany jako ikona wyświetlana przez przeglądarkę.',

  'updates' => [
    'title' => 'Aktualizacje',
    'isUpToDate' => 'Używasz Nova {{current}}. Twój panel jest aktualny!',
    'needsUpdate' => 'Używasz Nova {{current}}. Dostępna jest aktualizacja!',
    'changelog' => 'Co nowego w Nova {{latest}}?',

    'expand' => 'Rozwiń',
    'collapse' => 'Zwiń',

    'download' => 'Pobierz najnowszą aktualizację z następujących platform:',
  ],

  'factoryReset' => [
    'title' => 'Przywróć Nova do ustawień fabrycznych',
    'flavorText' => 'Przywracając Nova do ustawień fabrycznych, usuniesz wszystkie zmiany wprowadzone w motywie i przywrócisz go do wyglądu na nowej instalacji. <1>Zazwyczaj nie powinieneś tego robić.</1>',
    'button' => 'Przywróć do ustawień fabrycznych',

    'dangerFlavorText' => 'Czy na pewno chcesz przywrócić Nova do ustawień fabrycznych? <1>Stracisz wszystkie swoje zmiany.</1>',
    'reset' => 'Przywróć',
  ],

  'backup' => 'Wykonaj kopię zapasową swoich zmian',
  'backupFlavorText' => 'Możesz wyeksportować bieżące ustawienia do pliku kopii zapasowej lub zaimportować wcześniej zapisaną kopię. Kopia zapasowa zawiera wszystkie zmiany wprowadzone w Nova Studio.',
  // buttons for the backup section
  'import' => 'Importuj kopię zapasową', // alternatively Load backup
  'export' => 'Eksportuj kopię zapasową', // alternatively Download/Save backup
];
