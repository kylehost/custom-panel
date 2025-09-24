<?php

return [
  'title' => 'SSH Keys',
  'noKeys' => 'No SSH Keys exist for this account.',

  'createKey' => [
    'title' => 'Create a new SSH key',
    'name' => 'SSH key name',
    'key' => 'Public key',
    'keyDesc' => 'Enter your public SSH key.',

    'create' => 'Create',
  ],

  'addedOn' => 'Added on: {{createdAt, datetime}}',

  'deleteKey' => [
    'title' => 'Delete SSH key',
    'confirm' => 'Delete key',
    'flavorText' => 'Removing the <1>{{name}}</1> SSH key will invalidate its usage across the panel.'
  ],
];
