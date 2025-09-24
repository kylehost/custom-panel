<?php

return [
  'title' => 'SSH-Schlüssel',
  'noKeys' => 'Für dieses Konto existieren keine SSH-Schlüssel.',

  'createKey' => [
    'title' => 'Neuen SSH-Schlüssel erstellen',
    'name' => 'Name des SSH-Schlüssels',
    'key' => 'Öffentlicher Schlüssel',
    'keyDesc' => 'Geben Sie Ihren öffentlichen SSH-Schlüssel ein.',

    'create' => 'Erstellen',
  ],

  'addedOn' => 'Hinzugefügt am: {{createdAt, datetime}}',

  'deleteKey' => [
    'title' => 'SSH-Schlüssel löschen',
    'confirm' => 'Schlüssel löschen',
    'flavorText' => 'Das Entfernen des <1>{{name}}</1> SSH-Schlüssels macht ihn in der gesamten Oberfläche ungültig.'
  ],
];