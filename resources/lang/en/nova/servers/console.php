<?php

return [
  'title' => 'Console',

  'power' => [
    'start' => 'Start',
    'restart' => 'Restart',
    'stop' => 'Stop',
    'kill' => 'Kill', // aka force stop

    'force_stop' => 'Forcibly Stop Process',
    'force_stop_flavor_text' => 'Forcibly stopping a server can lead to data corruption.',
    'force_stop_continue' => 'Continue',
  ],

  'statuses' => [
    'offline' => 'Offline',
    'starting' => 'Starting',
    'running' => 'Running',
  ],

  'cards' => [
    'address' => 'Address',
    'uptime' => 'Uptime',
    'cpu' => 'CPU load',
    'memory' => 'Memory', // RAM, not drive/disk/storage
    'disk' => 'Disk',
    'network' => 'Network',
    'network_inbound' => 'Inbound',
    'network_outbound' => 'Outbound',
    'server_id' => 'Server ID',
  ],

  'node_maintenance' => 'The node that this server is hosted on is currently under maintenance and all actions are unavailable.',
  'installing' => 'This server is currently being installed and most actions are unavailable.',
  'transferring' => 'This server is currently being transferred to another node and all actions are unavailable.',

  'command_input' => 'Enter a command...',
];
