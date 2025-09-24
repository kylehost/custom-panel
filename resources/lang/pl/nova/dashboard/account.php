<?php

return [
  'title' => 'Twoje konto',
  '2faDisabled' => '<0>Uwierzytelnianie dwuskładnikowe nie jest włączone.</0> Uwierzytelnianie dwuskładnikowe jest ważne dla bezpieczeństwa Twojego konta.',
  'twoFactorRedirect' => 'Aby kontynuować, musisz włączyć uwierzytelnianie dwuskładnikowe na swoim koncie.',

  // actions
  'action' => [
    'details' => 'Zmień szczegóły', // account details (name, username, email)
    'password' => 'Zmień hasło',
    '2fa' => [
      'enable' => 'Włącz 2FA',
      'disable' => 'Wyłącz 2FA',
    ],
  ],

  // details dialog
  'detailsDialog' => [
    'title' => 'Aktualizuj szczegóły konta',
    'confirm' => 'Aktualizuj szczegóły',
    'updated' => 'Twoje szczegóły konta zostały zaktualizowane.',
  ],

  'passwordDialog' => [
    'title' => 'Aktualizuj hasło konta',

    'currentPassword' => 'Obecne hasło',
    'currentPasswordError' => 'Musisz podać obecne hasło.',

    'newPassword' => 'Nowe hasło',
    'newPasswordFlavorText' => 'Twoje nowe hasło powinno mieć co najmniej 8 znaków i być unikalne dla tej witryny.',
    'newPasswordRequired' => 'Hasło jest wymagane.',
    'newPasswordShort' => 'Hasło musi mieć co najmniej 8 znaków.',

    'confirmNewPassword' => 'Potwierdź nowe hasło',
    'confirmNewPasswordError' => 'Potwierdzenie hasła nie pasuje do wprowadzonego hasła.',

    'confirm' => 'Aktualizuj hasło',
  ],

  '2faDialog' => [
    'title' => 'Włącz uwierzytelnianie dwuskładnikowe',
    'subtitle' => 'Pomóż zabezpieczyć swoje konto przed nieautoryzowanym dostępem. Za każdym razem podczas logowania zostaniesz poproszony o jednorazowy kod dostępu.',

    'scanCode' => 'Zeskanuj kod QR powyżej za pomocą wybranej aplikacji do uwierzytelniania dwuskładnikowego. Następnie wprowadź 6-cyfrowy kod wygenerowany w polu poniżej.',
    'enterPassword' => 'Wprowadź hasło do swojego konta poniżej.',

    'confirm' => 'Włącz',
    'confirmDisabledTooltip' => 'Musisz wprowadzić hasło do swojego konta i 6-cyfrowy kod, aby kontynuować.',
  ],

  'languages' => [
    'title' => 'Języki',
    'flavorText' => 'Wybierz język z listy poniżej.'
  ],
];
