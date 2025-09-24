<?php

return [
  'title' => 'Użytkownicy',
  'noSubusers' => 'Wygląda na to, że nie masz żadnych podużytkowników.',

  'user' => [
    // if your language formats names differently (e.g. family names come first in Hungarian or Japanese), change the string here
    'fullName' => '{{subuser.firstName}} {{subuser.lastName}}',

    // shown in a tooltip, 2FA should ideally be a shortcut
    '2faEnabled' => '2FA włączone',
    '2faDisabled' => '2FA wyłączone',

    // pluralize
    'permissions' => '{{count}} uprawnień',
    'permissions_one' => '1 uprawnienie',
    'permissions_few' => '{{count}} uprawnienia',
    'permissions_many' => '{{count}} uprawnień',

    'editSubuser' => 'Edytuj podużytkownika',
  ],

  'remove' => [
    'title' => 'Usunąć tego podużytkownika?',
    'confirm' => 'Usuń podużytkownika',
    'flavorText' => 'Czy na pewno chcesz usunąć tego podużytkownika? Natychmiast zostaną mu odebrane wszystkie uprawnienia dostępu do tego serwera.',
    'deleteAriaLabel' => 'Usuń podużytkownika',
  ],

  'edit' => [
    'titles' => [
      'invite' => 'Zaproś użytkownika',
      'view' => 'Wyświetl uprawnienia dla {{subuser.email}}',
      'modify' => 'Modyfikuj uprawnienia dla {{subuser.email}}',
    ],

    'userEmail' => 'Adres e-mail użytkownika',
    'userEmailDesc' => 'Wprowadź adres e-mail użytkownika, którego chcesz zaprosić jako podużytkownika do tego serwera.',

    'selectAll' => 'Zaznacz wszystkie uprawnienia',
    'selectAllDesc' => 'Zaznacza wszystkie możliwe uprawnienia dla tego użytkownika.',

    'close' => 'Zamknij',
    'save' => 'Zapisz',
    'inviteUser' => 'Zaproś użytkownika',

    // note: the title part of this (e.g. Control Permissions) will be left untranslated.
    // in other languages, you might want to put the title in quotes, e.g. 'Uprawnienia "Control"'
    'permissionTitle' => '{{title}} Uprawnienia',

    'nonRootPerms' => 'Tylko uprawnienia, które są obecnie przypisane do Twojego konta, mogą być wybrane podczas tworzenia lub modyfikowania innych użytkowników.',

    'errors' => [
      'emailMax' => 'Adresy e-mail nie mogą przekraczać 191 znaków.',
      'emailReq' => 'Należy podać prawidłowy adres e-mail.',
    ],
  ],
];