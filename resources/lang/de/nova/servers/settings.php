<?php

return [
  'title' => 'Einstellungen',

  'rename' => [
    'title' => 'Serverinformationen',
    'description' => 'Ändern Sie hier den Namen und die Beschreibung Ihres Servers.',

    'nameField' => 'Name',
    'descField' => 'Beschreibung',
    'save' => 'Speichern',
  ],

  'sftpDetails' => [
    'title' => 'SFTP-Details',
    'description' => 'Sie können Apps wie Filezilla oder WinSCP verwenden, um die Dateien Ihres Servers ohne den Browser zu verwalten. Ihr SFTP-Passwort ist dasselbe wie das Passwort, das Sie zum Zugriff auf das Panel verwenden.',
    'address' => 'Serveradresse',
    'username' => 'Benutzername',
    'launch' => 'SFTP starten',
  ],

  'debug' => [
    'title' => 'Debug-Informationen',
    'description' => 'Diese Informationen enthalten Details, die für den Support hilfreich sein können.',
    'node' => 'Node', // a node is the Wings instance that actually hosts the server
    'serverId' => 'Server-ID',
  ],

  'reinstall' => [
    'title' => 'Server neu installieren',
    'description' => 'Durch die Neuinstallation Ihres Servers wird dieser gestoppt und dann das Installationsskript erneut ausgeführt, das ihn ursprünglich eingerichtet hat. Einige Dateien können während dieses Vorgangs gelöscht oder geändert werden. Bitte sichern Sie Ihre Daten, bevor Sie fortfahren.',

    'dialogTitle' => 'Server-Neuinstallation bestätigen',
    'confirm' => 'Ja, Server neu installieren',
    'flavorText' => 'Ihr Server wird gestoppt und einige Dateien können während dieses Vorgangs gelöscht oder geändert werden. Sind Sie sicher, dass Sie fortfahren möchten?',
  ],
];