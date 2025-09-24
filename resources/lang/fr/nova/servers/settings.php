<?php

return [
  'title' => 'Paramètres',

  'rename' => [
    'title' => 'Informations serveur',
    'description' => 'Modifiez le nom et la description de votre serveur ici.',

    'nameField' => 'Nom',
    'descField' => 'Description',
    'save' => 'Enregistrer',
  ],

  'sftpDetails' => [
    'title' => 'Détails SFTP',
    'description' => 'Vous pouvez utiliser des applications telles que Filezilla ou WinSCP pour gérer les fichiers de votre serveur sans utiliser le navigateur. Votre mot de passe SFTP est le même que le mot de passe que vous utilisez pour accéder au panneau.',
    'address' => 'Adresse du serveur',
    'username' => 'Nom d\'utilisateur',
    'launch' => 'Lancer SFTP',
  ],

  'debug' => [
    'title' => 'Informations de débogage',
    'description' => 'Ces informations contiennent des détails qui peuvent être utiles pour le support technique.',
    'node' => 'Nœud', // a node is the Wings instance that actually hosts the server
    'serverId' => 'ID du serveur',
  ],

  'reinstall' => [
    'title' => 'Réinstaller le serveur',
    'description' => 'La réinstallation de votre serveur l\'arrêtera, puis relancera le script d\'installation qui l\'a initialement configuré. Certains fichiers peuvent être supprimés ou modifiés pendant ce processus, veuillez sauvegarder vos données avant de continuer.',

    'dialogTitle' => 'Confirmer la réinstallation du serveur',
    'confirm' => 'Oui, réinstaller le serveur',
    'flavorText' => 'Votre serveur sera arrêté et certains fichiers peuvent être supprimés ou modifiés pendant ce processus, êtes-vous sûr de vouloir continuer ?',
  ],
];