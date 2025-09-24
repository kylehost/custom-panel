<?php

return [
  'title' => 'Users',
  'noSubusers' => 'It looks like you don\'t have any subusers.',

  'user' => [
    // if your language formats names differently (e.g. family names come first in Hungarian or Japanese), change the string here
    'fullName' => '{{subuser.firstName}} {{subuser.lastName}}',

    // shown in a tooltip, 2FA should ideally be a shortcut
    '2faEnabled' => '2FA enabled',
    '2faDisabled' => '2FA disabled',

    // pluralize
    'permissions' => '{{count}} permissions',

    'editSubuser' => 'Edit subuser',
  ],

  'remove' => [
    'title' => 'Delete this subuser?',
    'confirm' => 'Remove subuser',
    'flavorText' => 'Are you sure you wish to remove this subuser? They will have all access to this server revoked immediately.',
    'deleteAriaLabel' => 'Delete subuser',
  ],

  'edit' => [
    'titles' => [
      'invite' => 'Invite a user',
      'view' => 'View permissions for {{subuser.email}}',
      'modify' => 'Modify permissions for {{subuser.email}}',
    ],

    'userEmail' => 'User e-mail',
    'userEmailDesc' => 'Enter the e-mail address of the user you wish to invite as a subuser for this server.',

    'selectAll' => 'Select all permissions',
    'selectAllDesc' => 'Selects all possible permissions for this user.',

    'close' => 'Close',
    'save' => 'Save',
    'inviteUser' => 'Invite user',

    // note: the title part of this (e.g. Control Permissions) will be left untranslated.
    // in other languages, you might want to put the title in quotes, e.g. 'Uprawnienia "Control"'
    'permissionTitle' => '{{title}} Permissions',

    'nonRootPerms' => 'Only permissions which your account is currently assigned may be selected when creating or modifying other users.',

    'errors' => [
      'emailMax' => 'E-mail addresses must not exceed 191 characters.',
      'emailReq' => 'A valid e-mail address must be provided.',
    ],
  ],
];
