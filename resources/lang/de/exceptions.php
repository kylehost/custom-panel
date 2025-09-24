<?php

return [
    'daemon_connection_failed' => 'Es gab einen Fehler beim Versuch, mit dem Daemon zu kommunizieren, was zu einem HTTP/:code Antwortcode führte. Dieser Fehler wurde protokolliert.',
    'node' => [
        'servers_attached' => 'Ein Node darf keine Server verknüpft haben, um gelöscht werden zu können.',
        'daemon_off_config_updated' => 'Die Daemon-Konfiguration <strong>wurde aktualisiert</strong>, jedoch ist ein Fehler beim automatischen Aktualisieren der Konfigurationsdatei auf dem Daemon aufgetreten. Sie müssen die Konfigurationsdatei (config.yml) manuell aktualisieren, damit diese Änderungen wirksam werden.',
    ],
    'allocations' => [
        'server_using' => 'Ein Server ist derzeit dieser Zuweisung zugewiesen. Eine Zuweisung kann nur gelöscht werden, wenn kein Server zugewiesen ist.',
        'too_many_ports' => 'Das Hinzufügen von mehr als 1000 Ports auf einmal ist nicht unterstützt.',
        'invalid_mapping' => 'Die Zuordnung für :port war ungültig und konnte nicht verarbeitet werden.',
        'cidr_out_of_range' => 'CIDR-Notation erlaubt nur Masken zwischen /25 und /32.',
        'port_out_of_range' => 'Ports in einer Zuweisung müssen größer als 1024 und kleiner oder gleich 65535 sein.',
    ],
    'nest' => [
        'delete_has_servers' => 'Ein Nest mit aktiven Servern kann nicht aus dem Panel gelöscht werden.',
        'egg' => [
            'delete_has_servers' => 'Ein Egg mit aktiven Servern kann nicht aus dem Panel gelöscht werden.',
            'invalid_copy_id' => 'Das ausgewählte Egg zum Kopieren eines Skripts existiert entweder nicht oder kopiert selbst ein Skript.',
            'must_be_child' => 'Die "Kopiereinstellungen von"-Direktive für dieses Egg muss eine untergeordnete Option für das ausgewählte Nest sein.',
            'has_children' => 'Dieses Egg ist Elternteil eines oder mehrerer anderer Eggs. Bitte löschen Sie diese Eggs zuerst, bevor Sie dieses Egg löschen.',
        ],
        'variables' => [
            'env_not_unique' => 'Die Umgebungsvariable :name muss für dieses Egg eindeutig sein.',
            'reserved_name' => 'Die Umgebungsvariable :name ist geschützt und kann keiner Variablen zugewiesen werden.',
            'bad_validation_rule' => 'Die Validierungsregel ":rule" ist keine gültige Regel für diese Anwendung.',
        ],
        'importer' => [
            'json_error' => 'Es gab einen Fehler beim Parsen der JSON-Datei: :error.',
            'file_error' => 'Die bereitgestellte JSON-Datei war ungültig.',
            'invalid_json_provided' => 'Die bereitgestellte JSON-Datei hat kein erkennbares Format.',
        ],
    ],
    'subusers' => [
        'editing_self' => 'Das Bearbeiten Ihres eigenen Unterbenutzerkontos ist nicht zulässig.',
        'user_is_owner' => 'Sie können den Serverbesitzer nicht als Unterbenutzer für diesen Server hinzufügen.',
        'subuser_exists' => 'Ein Benutzer mit dieser E-Mail-Adresse ist bereits als Unterbenutzer für diesen Server zugewiesen.',
    ],
    'databases' => [
        'delete_has_databases' => 'Es kann kein Datenbankhost-Server gelöscht werden, der aktive Datenbanken verknüpft hat.',
    ],
    'tasks' => [
        'chain_interval_too_long' => 'Das maximale Intervall für eine verkettete Aufgabe beträgt 15 Minuten.',
    ],
    'locations' => [
        'has_nodes' => 'Es kann kein Standort gelöscht werden, der aktive Knoten verknüpft hat.',
    ],
    'users' => [
        'node_revocation_failed' => 'Schlüssel auf <a href=":link">Node #:node</a> konnten nicht widerrufen werden. :error',
    ],
    'deployment' => [
        'no_viable_nodes' => 'Es konnten keine Knoten gefunden werden, die die für die automatische Bereitstellung festgelegten Anforderungen erfüllen.',
        'no_viable_allocations' => 'Es konnten keine Zuweisungen gefunden werden, die die Anforderungen für die automatische Bereitstellung erfüllen.',
    ],
    'api' => [
        'resource_not_found' => 'Die angeforderte Ressource existiert nicht auf diesem Server.',
    ],
];
