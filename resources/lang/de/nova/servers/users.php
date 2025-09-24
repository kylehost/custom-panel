<?php

return [
  'title' => 'Benutzer',
  'noSubusers' => 'Es scheint, als hätten Sie keine Unterbenutzer.',

  'user' => [
    // if your language formats names differently (e.g. family names come first in Hungarian or Japanese), change the string here
    'fullName' => '{{subuser.firstName}} {{subuser.lastName}}',

    // shown in a tooltip, 2FA should ideally be a shortcut
    '2faEnabled' => '2FA aktiviert',
    '2faDisabled' => '2FA deaktiviert',

    // pluralize
    'permissions' => '{{count}} Berechtigungen',

    'editSubuser' => 'Unterbenutzer bearbeiten',
  ],

  'remove' => [
    'title' => 'Diesen Unterbenutzer löschen?',
    'confirm' => 'Unterbenutzer entfernen',
    'flavorText' => 'Sind Sie sicher, dass Sie diesen Unterbenutzer entfernen möchten? Ihm werden sofort alle Zugriffsrechte auf diesen Server entzogen.',
    'deleteAriaLabel' => 'Unterbenutzer löschen',
  ],

  'edit' => [
    'titles' => [
      'invite' => 'Benutzer einladen',
      'view' => 'Berechtigungen für {{subuser.email}} anzeigen',
      'modify' => 'Berechtigungen für {{subuser.email}} bearbeiten',
    ],

    'userEmail' => 'Benutzer-E-Mail',
    'userEmailDesc' => 'Geben Sie die E-Mail-Adresse des Benutzers ein, den Sie als Unterbenutzer für diesen Server einladen möchten.',

    'selectAll' => 'Alle Berechtigungen auswählen',
    'selectAllDesc' => 'Wählt alle möglichen Berechtigungen für diesen Benutzer aus.',

    'close' => 'Schließen',
    'save' => 'Speichern',
    'inviteUser' => 'Benutzer einladen',

    // note: the title part of this (e.g. Control Permissions) will be left untranslated.
    // in other languages, you might want to put the title in quotes, e.g. 'Uprawnienia "Control"'
    'permissionTitle' => '{{title}} Berechtigungen',

    'nonRootPerms' => 'Nur Berechtigungen, die Ihrem Konto derzeit zugewiesen sind, können beim Erstellen oder Bearbeiten anderer Benutzer ausgewählt werden.',

    'errors' => [
      'emailMax' => 'E-Mail-Adressen dürfen 191 Zeichen nicht überschreiten.',
      'emailReq' => 'Eine gültige E-Mail-Adresse muss angegeben werden.',
    ],
  ],
];