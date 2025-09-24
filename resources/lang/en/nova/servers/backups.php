<?php

return [
  'title' => 'Backups',
  'noBackups' => 'It looks like there are no backups currently stored for this server.',
  'backupsBlocked' => 'Backups cannot be created for this server.',
  'backupsCreated' => '{{count}} of {{limit}} backups have been created for this server.',

  'name' => 'Name',
  'size' => 'Size',
  'hash' => 'Hash',

  'createdOn' => 'Created on {{date, datetime}}',

  // shown next to the backup name
  'failed' => 'Failed',

  'create' => [
    'btn' => 'Create backup',
    'title' => 'Create server backup',
    'confirm' => 'Start backup',

    'nameField' => 'Backup name',
    'nameDesc' => 'If provided, the name that should be used to reference this backup.',
    'ignoredField' => 'Ignored files and directories',
    'ignoredDesc' => 'Enter the files or folders to ignore while generating this backup. Leave blank to use the contents of the .pteroignore file in the root of the server directory, if present. Wildcard matching of files and folders is supported in addition to negating a rule by prefixing the path with an exclamation point.',
    'lockedField' => 'Locked',
    'lockedDesc' => 'Prevents this backup from being deleted until explicitly unlocked.',
  ],

  // context menu and its items
  'menu' => [
    'download' => 'Download',
    'restore' => 'Restore',
    'unlock' => 'Unlock',
    'lock' => 'Lock',
    'delete' => 'Delete',
  ],

  'unlock' => [
    'title' => 'Unlock {{name}}',
    'flavorText' => 'This backup will no longer be protected from automated or accidental deletions.',
  ],

  'restore' => [
    'title' => 'Restore {{name}}',
    'confirm' => 'Restore',
    'flavorText' => 'Your server will be stopped. You will not be able to control the power state, access the file manager, or create additional backups until completed.',
    'deleteCheckbox' => 'Delete all files before restoring backup.',
  ],

  'delete' => [
    'title' => 'Delete {{name}}',
    'confirm' => 'Continue',
    'flavorText' => 'This is a permanent operation. The backup cannot be recovered once deleted.',
  ],
];
