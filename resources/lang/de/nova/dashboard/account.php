<?php

return [
  'title' => 'Ihr Konto',
  '2faDisabled' => '<0>Zwei-Faktor-Authentifizierung ist nicht aktiviert.</0> Zwei-Faktor-Authentifizierung ist wichtig für die Sicherheit Ihres Kontos.',
  'twoFactorRedirect' => 'Für die Fortsetzung muss die Zwei-Faktor-Authentifizierung für Ihr Konto aktiviert sein.',

  // actions
  'action' => [
    'details' => 'Details ändern', // account details (name, username, email)
    'password' => 'Passwort ändern',
    '2fa' => [
      'enable' => '2FA aktivieren',
      'disable' => '2FA deaktivieren',
    ],
  ],

  // details dialog
  'detailsDialog' => [
    'title' => 'Kontodetails aktualisieren',
    'confirm' => 'Details aktualisieren',
    'updated' => 'Ihre Kontodetails wurden aktualisiert.',
  ],

  'passwordDialog' => [
    'title' => 'Kontopasswort aktualisieren',

    'currentPassword' => 'Aktuelles Passwort',
    'currentPasswordError' => 'Sie müssen Ihr aktuelles Passwort angeben.',

    'newPassword' => 'Neues Passwort',
    'newPasswordFlavorText' => 'Ihr neues Passwort sollte mindestens 8 Zeichen lang sein und für diese Website eindeutig sein.',
    'newPasswordRequired' => 'Passwort ist erforderlich.',
    'newPasswordShort' => 'Das Passwort muss mindestens 8 Zeichen lang sein.',

    'confirmNewPassword' => 'Neues Passwort bestätigen',
    'confirmNewPasswordError' => 'Die Passwortbestätigung stimmt nicht mit dem eingegebenen Passwort überein.',

    'confirm' => 'Passwort aktualisieren',
  ],

  '2faDialog' => [
    'title' => 'Zwei-Faktor-Authentifizierung aktivieren',
    'subtitle' => 'Helfen Sie, Ihr Konto vor unbefugtem Zugriff zu schützen. Sie werden bei jeder Anmeldung aufgefordert, einen einmaligen Code einzugeben.',

    'scanCode' => 'Scannen Sie den QR-Code oben mit der Zwei-Faktor-Authentifizierungs-App Ihrer Wahl. Geben Sie dann den generierten 6-stelligen Code in das Feld unten ein.',
    'enterPassword' => 'Geben Sie Ihr Kontopasswort unten ein.',

    'confirm' => 'Aktivieren',
    'confirmDisabledTooltip' => 'Sie müssen Ihr Kontopasswort und den 6-stelligen Code eingeben, um fortzufahren.',
  ],

  'languages' => [
    'title' => 'Sprachen',
    'flavorText' => 'Wählen Sie eine Sprache aus der Liste unten aus.'
  ],
];