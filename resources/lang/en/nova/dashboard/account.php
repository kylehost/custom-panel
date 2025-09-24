<?php

return [
  'title' => 'Your Account',
  '2faDisabled' => '<0>Two-factor authentication is not enabled.</0> Two-factor authentication is important for your account\'s safety.',
  'twoFactorRedirect' => 'Your account must have two-factor authentication enabled in order to continue.',

  // actions
  'action' => [
    'details' => 'Change details', // account details (name, username, email)
    'password' => 'Change password',
    '2fa' => [
      'enable' => 'Enable 2FA',
      'disable' => 'Disable 2FA',
    ],
  ],

  // details dialog
  'detailsDialog' => [
    'title' => 'Update account details',
    'confirm' => 'Update details',
    'updated' => 'Your account details have been updated.',
  ],

  'passwordDialog' => [
    'title' => 'Update account password',

    'currentPassword' => 'Current password',
    'currentPasswordError' => 'You must provide your current password.',

    'newPassword' => 'New password',
    'newPasswordFlavorText' => 'Your new password should be at least 8 characters in length and unique to this website.',
    'newPasswordRequired' => 'Password is required.',
    'newPasswordShort' => 'Password must be at least 8 characters.',

    'confirmNewPassword' => 'Confirm new password',
    'confirmNewPasswordError' => 'Password confirmation does not match the password you entered.',

    'confirm' => 'Update password',
  ],

  '2faDialog' => [
    'title' => 'Enable two-factor authentication',
    'subtitle' => 'Help protect your account from unauthorized access. You\'ll be prompted for a one-time passcode each time you sign in.',

    'scanCode' => 'Scan the QR code above using the two-factor authentication app of your choice. Then, enter the 6-digit code generated into the field below.',
    'enterPassword' => 'Enter your account password below.',

    'confirm' => 'Enable',
    'confirmDisabledTooltip' => 'You must enter your account password and the 6-digit code to continue.',
  ],

  'languages' => [
    'title' => 'Languages',
    'flavorText' => 'Choose a language from the list below.'
  ],
];
