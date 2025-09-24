<?php

return [
  'title' => 'Utenti',
  'noSubusers' => 'Non sembra che tu abbia sottoutenti.',

  'user' => [
    // if your language formats names differently (e.g. family names come first in Hungarian or Japanese), change the string here
    'fullName' => '{{subuser.firstName}} {{subuser.lastName}}',

    // shown in a tooltip, 2FA should ideally be a shortcut
    '2faEnabled' => '2FA abilitato',
    '2faDisabled' => '2FA disabilitato',

    // pluralize
    'permissions' => '{{count}} permessi',

    'editSubuser' => 'Modifica sottoutente',
  ],

  'remove' => [
    'title' => 'Eliminare questo sottoutente?',
    'confirm' => 'Rimuovi sottoutente',
    'flavorText' => 'Sei sicuro di voler rimuovere questo sottoutente? Verrà revocato immediatamente l\'accesso a questo server.',
    'deleteAriaLabel' => 'Elimina sottoutente',
  ],

  'edit' => [
    'titles' => [
      'invite' => 'Invita un utente',
      'view' => 'Visualizza i permessi per {{subuser.email}}',
      'modify' => 'Modifica i permessi per {{subuser.email}}',
    ],

    'userEmail' => 'E-mail utente',
    'userEmailDesc' => 'Inserisci l\'indirizzo e-mail dell\'utente che desideri invitare come sottoutente per questo server.',

    'selectAll' => 'Seleziona tutti i permessi',
    'selectAllDesc' => 'Seleziona tutti i permessi possibili per questo utente.',

    'close' => 'Chiudi',
    'save' => 'Salva',
    'inviteUser' => 'Invita utente',

    // note: the title part of this (e.g. Control Permissions) will be left untranslated.
    // in other languages, you might want to put the title in quotes, e.g. 'Uprawnienia "Control"'
    'permissionTitle' => 'Permessi {{title}}',

    'nonRootPerms' => 'Solo i permessi a cui il tuo account è attualmente assegnato possono essere selezionati durante la creazione o la modifica di altri utenti.',

    'errors' => [
      'emailMax' => 'Gli indirizzi e-mail non devono superare i 191 caratteri.',
      'emailReq' => 'È necessario fornire un indirizzo e-mail valido.',
    ],
  ],
];