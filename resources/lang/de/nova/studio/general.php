<?php

return [
  'title' => 'Allgemeine Einstellungen',
  'subtitle' => 'Konfiguriere Nova nach deinen Wünschen.',

  'customFooter' => 'Benutzerdefinierter Footer',
  'customFooterFlavorText' => 'Steuert, ob der Seiten-Footer einen benutzerdefinierten Footer enthalten soll.',

  'iconImage' => 'Icon-Bild',
  'iconImageFlavorText' => 'Dies sollte eine PNG-Datei sein. Sie wird auch als Icon verwendet, das vom Browser angezeigt wird.',

  'updates' => [
    'title' => 'Updates',
    'isUpToDate' => 'Du verwendest Nova {{current}}. Dein Panel ist auf dem neuesten Stand!',
    'needsUpdate' => 'Du verwendest Nova {{current}}. Es ist ein Update verfügbar!',
    'changelog' => 'Was ist neu in Nova {{latest}}?',

    'expand' => 'Erweitern',
    'collapse' => 'Einklappen',

    'download' => 'Lade das neueste Update von den folgenden Plattformen herunter:',
  ],

  'factoryReset' => [
    'title' => 'Nova auf Werkseinstellungen zurücksetzen',
    'flavorText' => 'Durch das Zurücksetzen von Nova auf Werkseinstellungen werden alle Anpassungen am Theme gelöscht und es wird in den Zustand einer Neuinstallation zurückversetzt. <1>Normalerweise musst du dies nicht tun.</1>',
    'button' => 'Auf Werkseinstellungen zurücksetzen',

    'dangerFlavorText' => 'Bist du sicher, dass du Nova auf Werkseinstellungen zurücksetzen möchtest? <1>Du verlierst alle deine Änderungen.</1>',
    'reset' => 'Zurücksetzen',
  ],

  'backup' => 'Sichere deine Änderungen',
  'backupFlavorText' => 'Du kannst deine aktuellen Einstellungen in eine Backup-Datei exportieren oder eine zuvor gespeicherte Datei importieren. Das Backup enthält alle Änderungen, die in Nova Studio vorgenommen wurden.',
  // buttons for the backup section
  'import' => 'Backup importieren', // alternatively Load backup
  'export' => 'Backup exportieren', // alternatively Download/Save backup
];