<?php

return [
  'title' => 'Utilisateurs',
  'noSubusers' => 'Il semble que vous n\'ayez pas de sous-utilisateurs.',

  'user' => [
    // if your language formats names differently (e.g. family names come first in Hungarian or Japanese), change the string here
    'fullName' => '{{subuser.firstName}} {{subuser.lastName}}',

    // shown in a tooltip, 2FA should ideally be a shortcut
    '2faEnabled' => '2FA activé',
    '2faDisabled' => '2FA désactivé',

    // pluralize
    'permissions' => '{{count}} permissions',

    'editSubuser' => 'Modifier le sous-utilisateur',
  ],

  'remove' => [
    'title' => 'Supprimer ce sous-utilisateur ?',
    'confirm' => 'Supprimer le sous-utilisateur',
    'flavorText' => 'Êtes-vous sûr de vouloir supprimer ce sous-utilisateur ? Tous ses accès à ce serveur seront révoqués immédiatement.',
    'deleteAriaLabel' => 'Supprimer le sous-utilisateur',
  ],

  'edit' => [
    'titles' => [
      'invite' => 'Inviter un utilisateur',
      'view' => 'Voir les permissions pour {{subuser.email}}',
      'modify' => 'Modifier les permissions pour {{subuser.email}}',
    ],

    'userEmail' => 'Adresse e-mail de l\'utilisateur',
    'userEmailDesc' => 'Entrez l\'adresse e-mail de l\'utilisateur que vous souhaitez inviter en tant que sous-utilisateur pour ce serveur.',

    'selectAll' => 'Sélectionner toutes les permissions',
    'selectAllDesc' => 'Sélectionne toutes les permissions possibles pour cet utilisateur.',

    'close' => 'Fermer',
    'save' => 'Enregistrer',
    'inviteUser' => 'Inviter l\'utilisateur',

    // note: the title part of this (e.g. Control Permissions) will be left untranslated.
    // in other languages, you might want to put the title in quotes, e.g. 'Uprawnienia "Control"'
    'permissionTitle' => 'Permissions {{title}}',

    'nonRootPerms' => 'Seules les permissions auxquelles votre compte est actuellement assigné peuvent être sélectionnées lors de la création ou de la modification d\'autres utilisateurs.',

    'errors' => [
      'emailMax' => 'Les adresses e-mail ne doivent pas dépasser 191 caractères.',
      'emailReq' => 'Une adresse e-mail valide doit être fournie.',
    ],
  ],
];