<?php

return [
  'title' => 'General Settings',
  'subtitle' => 'Configure Nova to your liking.',

  'customFooter' => 'Custom footer',
  'customFooterFlavorText' => 'Controls whether the page footer should contain a custom footer.',

  'iconImage' => 'Icon image',
  'iconImageFlavorText' => 'This should be a PNG file. It will also be used as the icon shown by the browser.',

  'updates' => [
    'title' => 'Updates',
    'isUpToDate' => 'You are running Nova {{current}}. Your panel is up to date!',
    'needsUpdate' => 'You are running Nova {{current}}. There is an update available!',
    'changelog' => 'What\'s new in Nova {{latest}}?',

    'expand' => 'Expand',
    'collapse' => 'Collapse',

    'download' => 'Download the latest update from the following platforms:',
  ],

  'factoryReset' => [
    'title' => 'Reset Nova to factory defaults',
    'flavorText' => 'By resetting Nova to factory defaults, you will delete all of the customization done to the theme and restore it to how it looks like on a brand new installation. <1>You usually shouldn\'t need to do this.</1>',
    'button' => 'Reset to factory defaults',

    'dangerFlavorText' => 'Are you sure you want to reset Nova to factory defaults? <1>You will lose all of your changes.</1>',
    'reset' => 'Reset',
  ],

  'backup' => 'Back up your changes',
  'backupFlavorText' => 'You can export your current settings to a backup file or import a previously saved one. The backup includes all changes made in Nova Studio.',
  // buttons for the backup section
  'import' => 'Import backup', // alternatively Load backup
  'export' => 'Export backup', // alternatively Download/Save backup
];
