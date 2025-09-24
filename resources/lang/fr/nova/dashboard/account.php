<?php

return [
  'title' => 'Votre Compte',
  '2faDisabled' => '<0>L\'authentification à deux facteurs n\'est pas activée.</0> L\'authentification à deux facteurs est importante pour la sécurité de votre compte.',
  'twoFactorRedirect' => 'Votre compte doit avoir l\'authentification à deux facteurs activée pour continuer.',

  // actions
  'action' => [
    'details' => 'Modifier les informations', // account details (name, username, email)
    'password' => 'Modifier le mot de passe',
    '2fa' => [
      'enable' => 'Activer l\'authentification à deux facteurs',
      'disable' => 'Désactiver l\'authentification à deux facteurs',
    ],
  ],

  // details dialog
  'detailsDialog' => [
    'title' => 'Mettre à jour les informations du compte',
    'confirm' => 'Mettre à jour les informations',
    'updated' => 'Vos informations de compte ont été mises à jour.',
  ],

  'passwordDialog' => [
    'title' => 'Mettre à jour le mot de passe du compte',

    'currentPassword' => 'Mot de passe actuel',
    'currentPasswordError' => 'Vous devez indiquer votre mot de passe actuel.',

    'newPassword' => 'Nouveau mot de passe',
    'newPasswordFlavorText' => 'Votre nouveau mot de passe doit comporter au moins 8 caractères et être unique à ce site web.',
    'newPasswordRequired' => 'Le mot de passe est requis.',
    'newPasswordShort' => 'Le mot de passe doit comporter au moins 8 caractères.',

    'confirmNewPassword' => 'Confirmer le nouveau mot de passe',
    'confirmNewPasswordError' => 'La confirmation du mot de passe ne correspond pas au mot de passe saisi.',

    'confirm' => 'Mettre à jour le mot de passe',
  ],

  '2faDialog' => [
    'title' => 'Activer l\'authentification à deux facteurs',
    'subtitle' => 'Aidez à protéger votre compte contre les accès non autorisés. Vous devrez entrer un code à usage unique à chaque connexion.',

    'scanCode' => 'Scannez le code QR ci-dessus à l\'aide de l\'application d\'authentification à deux facteurs de votre choix. Entrez ensuite le code à 6 chiffres généré dans le champ ci-dessous.',
    'enterPassword' => 'Entrez votre mot de passe de compte ci-dessous.',

    'confirm' => 'Activer',
    'confirmDisabledTooltip' => 'Vous devez entrer votre mot de passe de compte et le code à 6 chiffres pour continuer.',
  ],

  'languages' => [
    'title' => 'Langues',
    'flavorText' => 'Choisissez une langue dans la liste ci-dessous.'
  ],
];