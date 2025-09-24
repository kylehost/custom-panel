<?php

return [
  'title' => 'API-Schlüssel',
  'no_keys' => 'Für dieses Konto existieren keine API-Schlüssel.',

  'delete_dialog' => [
    'title' => 'API-Schlüssel löschen',
    'confirm' => 'Schlüssel löschen',
    'flavor_text' => 'Alle Anfragen, die den <1>{{deleteIdentifier}}</1> Schlüssel verwenden, werden ungültig.',
  ],

  'last_used' => 'Zuletzt verwendet: {{lastUsedAt, datetime}}',
  'last_used_never' => 'Zuletzt verwendet: Nie',

  'create_key' => [
    'title' => 'Neuen API-Schlüssel erstellen',

    'desc' => 'Beschreibung',
    'desc_flavor_text' => 'Eine Beschreibung für diesen API-Schlüssel.',

    'allowed_ips' => 'Erlaubte IPs',
    'allowed_ips_flavor_text' => 'Lassen Sie dieses Feld leer, um jede IP-Adresse zur Verwendung dieses API-Schlüssels zu erlauben, andernfalls geben Sie jede IP-Adresse in eine neue Zeile ein.',

    'create' => 'Erstellen',
  ],

  'api_key_modal' => [
    'title' => 'Ihr API-Schlüssel',
    'text' => 'Der von Ihnen angeforderte API-Schlüssel wird unten angezeigt. Bitte speichern Sie diesen an einem sicheren Ort, er wird nicht erneut angezeigt.',
  ],
];