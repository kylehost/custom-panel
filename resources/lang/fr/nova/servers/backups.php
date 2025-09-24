<?php

return [
  'title' => 'Sauvegardes',
  'noBackups' => 'Il semble qu\'aucune sauvegarde ne soit actuellement stockée pour ce serveur.',
  'backupsBlocked' => 'Les sauvegardes ne peuvent pas être créées pour ce serveur.',
  'backupsCreated' => '{{count}} sauvegarde(s) sur {{limit}} ont été créées pour ce serveur.',

  'name' => 'Nom',
  'size' => 'Taille',
  'hash' => 'Hash',

  'createdOn' => 'Créé le {{date, datetime}}',

  // shown next to the backup name
  'failed' => 'Échoué',

  'create' => [
    'btn' => 'Créer une sauvegarde',
    'title' => 'Créer une sauvegarde de serveur',
    'confirm' => 'Démarrer la sauvegarde',

    'nameField' => 'Nom de la sauvegarde',
    'nameDesc' => 'Si fourni, le nom qui doit être utilisé pour référencer cette sauvegarde.',
    'ignoredField' => 'Fichiers et dossiers ignorés',
    'ignoredDesc' => 'Entrez les fichiers ou dossiers à ignorer lors de la génération de cette sauvegarde. Laissez vide pour utiliser le contenu du fichier .pteroignore à la racine du répertoire du serveur, s\'il est présent. La correspondance par caractères génériques des fichiers et des dossiers est prise en charge, en plus de la négation d\'une règle en préfixant le chemin avec un point d\'exclamation.',
    'lockedField' => 'Verrouillé',
    'lockedDesc' => 'Empêche cette sauvegarde d\'être supprimée jusqu\'à ce qu\'elle soit explicitement déverrouillée.',
  ],

  // context menu and its items
  'menu' => [
    'download' => 'Télécharger',
    'restore' => 'Restaurer',
    'unlock' => 'Déverrouiller',
    'lock' => 'Verrouiller',
    'delete' => 'Supprimer',
  ],

  'unlock' => [
    'title' => 'Déverrouiller {{name}}',
    'flavorText' => 'Cette sauvegarde ne sera plus protégée contre les suppressions automatisées ou accidentelles.',
  ],

  'restore' => [
    'title' => 'Restaurer {{name}}',
    'confirm' => 'Restaurer',
    'flavorText' => 'Votre serveur sera arrêté. Vous ne pourrez pas contrôler l\'état d\'alimentation, accéder au gestionnaire de fichiers ou créer des sauvegardes supplémentaires tant que l\'opération ne sera pas terminée.',
    'deleteCheckbox' => 'Supprimer tous les fichiers avant de restaurer la sauvegarde.',
  ],

  'delete' => [
    'title' => 'Supprimer {{name}}',
    'confirm' => 'Continuer',
    'flavorText' => 'Cette opération est permanente. La sauvegarde ne peut pas être récupérée une fois supprimée.',
  ],
];
