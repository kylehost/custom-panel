<?php

return [
  'title' => 'Il tuo Account',
  '2faDisabled' => '<0>L\'autenticazione a due fattori non è abilitata.</0> L\'autenticazione a due fattori è importante per la sicurezza del tuo account.',
  'twoFactorRedirect' => 'Il tuo account deve avere l\'autenticazione a due fattori abilitata per continuare.',

  // actions
  'action' => [
    'details' => 'Modifica dettagli', // account details (name, username, email)
    'password' => 'Cambia password',
    '2fa' => [
      'enable' => 'Abilita 2FA',
      'disable' => 'Disabilita 2FA',
    ],
  ],

  // details dialog
  'detailsDialog' => [
    'title' => 'Aggiorna dettagli account',
    'confirm' => 'Aggiorna dettagli',
    'updated' => 'I dettagli del tuo account sono stati aggiornati.',
  ],

  'passwordDialog' => [
    'title' => 'Aggiorna password account',

    'currentPassword' => 'Password attuale',
    'currentPasswordError' => 'Devi inserire la tua password attuale.',

    'newPassword' => 'Nuova password',
    'newPasswordFlavorText' => 'La tua nuova password dovrebbe essere lunga almeno 8 caratteri ed essere unica per questo sito web.',
    'newPasswordRequired' => 'La password è obbligatoria.',
    'newPasswordShort' => 'La password deve essere lunga almeno 8 caratteri.',

    'confirmNewPassword' => 'Conferma nuova password',
    'confirmNewPasswordError' => 'La conferma della password non corrisponde alla password inserita.',

    'confirm' => 'Aggiorna password',
  ],

  '2faDialog' => [
    'title' => 'Abilita autenticazione a due fattori',
    'subtitle' => 'Aiuta a proteggere il tuo account da accessi non autorizzati. Ti verrà richiesto un codice di accesso una tantum ogni volta che accedi.',

    'scanCode' => 'Scansiona il codice QR sopra utilizzando l\'app di autenticazione a due fattori che preferisci. Quindi, inserisci il codice a 6 cifre generato nel campo sottostante.',
    'enterPassword' => 'Inserisci la password del tuo account qui sotto.',

    'confirm' => 'Abilita',
    'confirmDisabledTooltip' => 'Devi inserire la password del tuo account e il codice a 6 cifre per continuare.',
  ],

  'languages' => [
    'title' => 'Lingue',
    'flavorText' => 'Scegli una lingua dalla lista sottostante.'
  ],
];