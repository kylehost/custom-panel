<?php

return [
  'title' => 'Databases',
  'databasesAllocated' => '{{length}} of {{limit}} databases have been allocated to this server.',
  'noDatabases' => 'It looks like you have no databases.',
  'databasesBlocked' => 'Databases cannot be created for this server.',

  'name' => 'Name',
  'endpoint' => 'Endpoint',
  'username' => 'Username',
  'connectionsFrom' => 'Connections from', // Accept connections from IP

  'newDatabaseBtn' => 'New database',
  'create' => [
    'title' => 'Create new database',

    'name' => 'Database name',
    'nameDesc' => 'A descriptive name for your database instance.',

    'connectionsFromDesc' => 'Where connections should be allowed from. Leave blank to allow connections from anywhere.',

    'createButton' => 'Create database',
  ],

  'delete' => [
    'title' => 'Confirm database deletion',
    'confirm' => 'Delete database',
    'flavorText' => 'Deleting a database is a permanent action, it cannot be undone. This will permanently delete the <1>{{name}}</1> database and remove all associated data.',

    'confirmName' => 'Confirm database name',
    'confirmNameDesc' => 'Enter the database name to confirm deletion.',
  ],

  'connDetails' => [
    'title' => 'Database connection details',
    'jdbc' => 'JDBC Connection String',
    'close' => 'Close',
    'rotatePassword' => 'Rotate Password',
  ],
];
