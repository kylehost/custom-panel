<?php

return [
  'title' => 'Settings',

  'rename' => [
    'title' => 'Server information',
    'description' => "Change your server's name and description here.",

    'nameField' => 'Name',
    'descField' => 'Description',
    'save' => 'Save',
  ],

  'sftpDetails' => [
    'title' => 'SFTP details',
    'description' => "You can use apps such as Filezilla or WinSCP to manage your server's files without the browser. Your SFTP password is the same as the password you use to access the panel.",
    'address' => 'Server address',
    'username' => 'Username',
    'launch' => 'Launch SFTP',
  ],

  'debug' => [
    'title' => 'Debug information',
    'description' => 'This information contains details that may be useful for support staff.',
    'node' => 'Node', // a node is the Wings instance that actually hosts the server
    'serverId' => 'Server ID',
  ],

  'reinstall' => [
    'title' => 'Reinstall server',
    'description' => 'Reinstalling your server will stop it, and then re-run the installation script that initially set it up. Some files may be deleted or modified during this process, please back up your data before continuing.',

    'dialogTitle' => 'Confirm server reinstallation',
    'confirm' => 'Yes, reinstall server',
    'flavorText' => 'Your server will be stopped and some files may be deleted or modified during this process, are you sure you wish to continue?',
  ],
];
