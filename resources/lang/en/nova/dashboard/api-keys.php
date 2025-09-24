<?php

return [
  'title' => 'API Keys',
  'no_keys' => 'No API keys exist for this account.',

  'delete_dialog' => [
    'title' => 'Delete API key',
    'confirm' => 'Delete key',
    'flavor_text' => 'All requests using the <1>{{deleteIdentifier}}</1> key will be invalidated.',
  ],

  'last_used' => 'Last used: {{lastUsedAt, datetime}}',
  'last_used_never' => 'Last used: Never',

  'create_key' => [
    'title' => 'Create a new API key',

    'desc' => 'Description',
    'desc_flavor_text' => 'A description of this API key.',

    'allowed_ips' => 'Allowed IPs',
    'allowed_ips_flavor_text' => 'Leave blank to allow any IP address to use this API key, otherwise provide each IP address on a new line.',

    'create' => 'Create',
  ],

  'api_key_modal' => [
    'title' => 'Your API key',
    'text' => 'The API key you have requested is shown below. Please store this in a safe location, it will not be shown again.',
  ],
];
