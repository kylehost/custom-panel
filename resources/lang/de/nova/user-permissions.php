<?php

return [
  'websocket' => [
    'description' => 'Ermöglicht dem Benutzer, sich mit dem Server-WebSocket zu verbinden, um Konsolenausgaben und Echtzeit-Serverstatistiken anzuzeigen.',
    'keys' => [
      'connect' => 'Ermöglicht einem Benutzer, sich mit der WebSocket-Instanz für einen Server zu verbinden, um die Konsole zu streamen.',
    ],
  ],

  'control' => [
    'description' => 'Berechtigungen, die steuern, ob ein Benutzer den Leistungsstatus eines Servers steuern oder Befehle senden kann.',
    'keys' => [
      'console' => 'Ermöglicht einem Benutzer, Befehle über die Konsole an die Serverinstanz zu senden.',
      'start' => 'Ermöglicht einem Benutzer, den Server zu starten, wenn er gestoppt ist.',
      'stop' => 'Ermöglicht einem Benutzer, einen Server zu stoppen, wenn er ausgeführt wird.',
      'restart' => 'Ermöglicht einem Benutzer, einen Server neu zu starten. Dies ermöglicht es ihm, den Server zu starten, wenn er offline ist, ihn aber nicht vollständig zu stoppen.',
    ],
  ],

  'user' => [
    'description' => 'Berechtigungen, die es einem Benutzer ermöglichen, andere Unterbenutzer auf einem Server zu verwalten. Sie können ihre eigenen Konten niemals bearbeiten oder Berechtigungen zuweisen, die sie selbst nicht haben.',
    'keys' => [
      'create' => 'Ermöglicht einem Benutzer, neue Unterbenutzer für den Server zu erstellen.',
      'read' => 'Ermöglicht dem Benutzer, Unterbenutzer und deren Berechtigungen für den Server anzuzeigen.',
      'update' => 'Ermöglicht einem Benutzer, andere Unterbenutzer zu ändern.',
      'delete' => 'Ermöglicht einem Benutzer, einen Unterbenutzer vom Server zu löschen.',
    ],
  ],

  'file' => [
    'description' => 'Berechtigungen, die steuern, ob ein Benutzer das Dateisystem für diesen Server ändern kann.',
    'keys' => [
      'create' => 'Ermöglicht einem Benutzer, zusätzliche Dateien und Ordner über das Panel oder den direkten Upload zu erstellen.',
      'read' => 'Ermöglicht einem Benutzer, den Inhalt eines Verzeichnisses anzuzeigen, aber nicht den Inhalt von Dateien anzuzeigen oder herunterzuladen.',
      'read-content' => 'Ermöglicht einem Benutzer, den Inhalt einer bestimmten Datei anzuzeigen. Dies ermöglicht dem Benutzer auch, Dateien herunterzuladen.',
      'update' => 'Ermöglicht einem Benutzer, den Inhalt einer vorhandenen Datei oder eines vorhandenen Verzeichnisses zu ändern.',
      'delete' => 'Ermöglicht einem Benutzer, Dateien oder Verzeichnisse zu löschen.',
      'archive' => 'Ermöglicht einem Benutzer, den Inhalt eines Verzeichnisses zu archivieren und vorhandene Archive auf dem System zu dekomprimieren.',
      'sftp' => 'Ermöglicht einem Benutzer, sich mit SFTP zu verbinden und Serverdateien mithilfe der zugewiesenen Dateiberechtigungen zu verwalten.',
    ],
  ],

  'backup' => [
    'description' => 'Berechtigungen, die steuern, ob ein Benutzer Server-Backups erstellen und verwalten kann.',
    'keys' => [
      'create' => 'Ermöglicht einem Benutzer, neue Backups für diesen Server zu erstellen.',
      'read' => 'Ermöglicht einem Benutzer, alle vorhandenen Backups für diesen Server anzuzeigen.',
      'delete' => 'Ermöglicht einem Benutzer, Backups aus dem System zu entfernen.',
      'download' => 'Ermöglicht einem Benutzer, ein Backup für den Server herunterzuladen. Gefahr: Dies ermöglicht einem Benutzer, auf alle Dateien für den Server im Backup zuzugreifen.',
      'restore' => 'Ermöglicht einem Benutzer, ein Backup für den Server wiederherzustellen. Gefahr: Dies ermöglicht dem Benutzer, alle Serverdateien im Prozess zu löschen.',
    ],
  ],

  // Steuert die Berechtigungen zum Bearbeiten oder Anzeigen der Serverzuordnungen.
  'allocation' => [
    'description' => 'Berechtigungen, die steuern, ob ein Benutzer die Portzuordnungen für diesen Server ändern kann.',
    'keys' => [
      'read' => 'Ermöglicht einem Benutzer, alle derzeit diesem Server zugewiesenen Zuordnungen anzuzeigen. Benutzer mit einem beliebigen Zugriffsniveau auf diesen Server können immer die primäre Zuordnung anzeigen.',
      'create' => 'Ermöglicht einem Benutzer, dem Server zusätzliche Zuordnungen zuzuweisen.',
      'update' => 'Ermöglicht einem Benutzer, die primäre Serverzuordnung zu ändern und Notizen zu jeder Zuordnung anzuhängen.',
      'delete' => 'Ermöglicht einem Benutzer, eine Zuordnung vom Server zu löschen.',
    ],
  ],

  // Steuert die Berechtigungen zum Bearbeiten oder Anzeigen der Serverstartparameter.
  'startup' => [
    'description' => 'Berechtigungen, die steuern, ob ein Benutzer die Startparameter dieses Servers anzeigen kann.',
    'keys' => [
      'read' => 'Ermöglicht einem Benutzer, die Startvariablen für einen Server anzuzeigen.',
      'update' => 'Ermöglicht einem Benutzer, die Startvariablen für den Server zu ändern.',
      'docker-image' => 'Ermöglicht einem Benutzer, das Docker-Image zu ändern, das beim Ausführen des Servers verwendet wird.',
    ],
  ],

  'database' => [
    'description' => 'Berechtigungen, die den Zugriff eines Benutzers auf die Datenbankverwaltung für diesen Server steuern.',
    'keys' => [
      'create' => 'Ermöglicht einem Benutzer, eine neue Datenbank für diesen Server zu erstellen.',
      'read' => 'Ermöglicht einem Benutzer, die Datenbank anzuzeigen, die diesem Server zugeordnet ist.',
      'update' => 'Ermöglicht einem Benutzer, das Passwort für eine Datenbankinstanz zu rotieren. Wenn der Benutzer keine Berechtigung zum Anzeigen des Passworts hat, wird das aktualisierte Passwort nicht angezeigt.',
      'delete' => 'Ermöglicht einem Benutzer, eine Datenbankinstanz von diesem Server zu löschen.',
      'view_password' => 'Ermöglicht einem Benutzer, das Passwort anzuzeigen, das einer Datenbankinstanz für diesen Server zugeordnet ist.',
    ],
  ],

  'schedule' => [
    'description' => 'Berechtigungen, die den Zugriff eines Benutzers auf die Zeitplanverwaltung für diesen Server steuern.',
    'keys' => [
      'create' => 'Ermöglicht einem Benutzer, neue Zeitpläne für diesen Server zu erstellen.', // task.create-schedule
      'read' => 'Ermöglicht einem Benutzer, Zeitpläne und die zugehörigen Aufgaben für diesen Server anzuzeigen.', // task.view-schedule, task.list-schedules
      'update' => 'Ermöglicht einem Benutzer, Zeitpläne und Zeitplanaufgaben für diesen Server zu aktualisieren.', // task.edit-schedule, task.queue-schedule, task.toggle-schedule
      'delete' => 'Ermöglicht einem Benutzer, Zeitpläne für diesen Server zu löschen.', // task.delete-schedule
    ],
  ],

  'settings' => [
    'description' => 'Berechtigungen, die den Zugriff eines Benutzers auf die Einstellungen für diesen Server steuern.',
    'keys' => [
      'rename' => 'Ermöglicht einem Benutzer, diesen Server umzubenennen und die Beschreibung zu ändern.',
      'reinstall' => 'Ermöglicht einem Benutzer, eine Neuinstallation dieses Servers auszulösen.',
    ],
  ],

  'activity' => [
    'description' => 'Berechtigungen, die den Zugriff eines Benutzers auf die Serveraktivitätsprotokolle steuern.',
    'keys' => [
      'read' => 'Ermöglicht einem Benutzer, die Aktivitätsprotokolle für den Server anzuzeigen.',
    ],
  ],
];
