<?php

return [
  'websocket' => [
    'description' => 'Permet à l\'utilisateur de se connecter au serveur websocket, lui donnant accès à la sortie de la console et aux statistiques du serveur en temps réel.',
    'keys' => [
      'connect' => 'Permet à un utilisateur de se connecter à l\'instance websocket d\'un serveur pour diffuser la console.',
    ],
  ],

  'control' => [
    'description' => 'Permissions qui contrôlent la capacité d\'un utilisateur à contrôler l\'état d\'alimentation d\'un serveur, ou à envoyer des commandes.',
    'keys' => [
      'console' => 'Permet à un utilisateur d\'envoyer des commandes à l\'instance de serveur via la console.',
      'start' => 'Permet à un utilisateur de démarrer le serveur s\'il est arrêté.',
      'stop' => 'Permet à un utilisateur d\'arrêter un serveur s\'il est en cours d\'exécution.',
      'restart' => 'Permet à un utilisateur d\'effectuer un redémarrage du serveur. Cela lui permet de démarrer le serveur s\'il est hors ligne, mais ne le met pas complètement à l\'arrêt.',
    ],
  ],

  'user' => [
    'description' => 'Permissions qui permettent à un utilisateur de gérer d\'autres sous-utilisateurs sur un serveur. Ils ne pourront jamais modifier leur propre compte, ni attribuer des permissions qu\'ils n\'ont pas eux-mêmes.',
    'keys' => [
      'create' => 'Permet à un utilisateur de créer de nouveaux sous-utilisateurs pour le serveur.',
      'read' => 'Permet à l\'utilisateur de visualiser les sous-utilisateurs et leurs permissions pour le serveur.',
      'update' => 'Permet à un utilisateur de modifier d\'autres sous-utilisateurs.',
      'delete' => 'Permet à un utilisateur de supprimer un sous-utilisateur du serveur.',
    ],
  ],

  'file' => [
    'description' => 'Permissions qui contrôlent la capacité d\'un utilisateur à modifier le système de fichiers pour ce serveur.',
    'keys' => [
      'create' => 'Permet à un utilisateur de créer des fichiers et des dossiers supplémentaires via le panneau ou le téléchargement direct.',
      'read' => 'Permet à un utilisateur de visualiser le contenu d\'un répertoire, mais pas de visualiser le contenu des fichiers ou de les télécharger.',
      'read-content' => 'Permet à un utilisateur de visualiser le contenu d\'un fichier donné. Cela permettra également à l\'utilisateur de télécharger des fichiers.',
      'update' => 'Permet à un utilisateur de mettre à jour le contenu d\'un fichier ou d\'un répertoire existant.',
      'delete' => 'Permet à un utilisateur de supprimer des fichiers ou des répertoires.',
      'archive' => 'Permet à un utilisateur d\'archiver le contenu d\'un répertoire ainsi que de décompresser les archives existantes sur le système.',
      'sftp' => 'Permet à un utilisateur de se connecter à SFTP et de gérer les fichiers du serveur en utilisant les autres permissions de fichier attribuées.',
    ],
  ],

  'backup' => [
    'description' => 'Permissions qui contrôlent la capacité d\'un utilisateur à générer et à gérer les sauvegardes du serveur.',
    'keys' => [
      'create' => 'Permet à un utilisateur de créer de nouvelles sauvegardes pour ce serveur.',
      'read' => 'Permet à un utilisateur de visualiser toutes les sauvegardes existantes pour ce serveur.',
      'delete' => 'Permet à un utilisateur de supprimer des sauvegardes du système.',
      'download' => 'Permet à un utilisateur de télécharger une sauvegarde pour le serveur. Danger : cela permet à un utilisateur d\'accéder à tous les fichiers du serveur dans la sauvegarde.',
      'restore' => 'Permet à un utilisateur de restaurer une sauvegarde pour le serveur. Danger : cela permet à l\'utilisateur de supprimer tous les fichiers du serveur dans le processus.',
    ],
  ],

  // Contrôle les permissions pour l'édition ou la visualisation des allocations d'un serveur.
  'allocation' => [
    'description' => 'Permissions qui contrôlent la capacité d\'un utilisateur à modifier les allocations de ports pour ce serveur.',
    'keys' => [
      'read' => 'Permet à un utilisateur de visualiser toutes les allocations actuellement attribuées à ce serveur. Les utilisateurs ayant un niveau d\'accès quelconque à ce serveur peuvent toujours visualiser l\'allocation principale.',
      'create' => 'Permet à un utilisateur d\'attribuer des allocations supplémentaires au serveur.',
      'update' => 'Permet à un utilisateur de modifier l\'allocation principale du serveur et d\'attacher des notes à chaque allocation.',
      'delete' => 'Permet à un utilisateur de supprimer une allocation du serveur.',
    ],
  ],

  // Contrôle les permissions pour l'édition ou la visualisation des paramètres de démarrage d'un serveur.
  'startup' => [
    'description' => 'Permissions qui contrôlent la capacité d\'un utilisateur à visualiser les paramètres de démarrage de ce serveur.',
    'keys' => [
      'read' => 'Permet à un utilisateur de visualiser les variables de démarrage d\'un serveur.',
      'update' => 'Permet à un utilisateur de modifier les variables de démarrage du serveur.',
      'docker-image' => 'Permet à un utilisateur de modifier l\'image Docker utilisée lors de l\'exécution du serveur.',
    ],
  ],

  'database' => [
    'description' => 'Permissions qui contrôlent l\'accès d\'un utilisateur à la gestion de la base de données pour ce serveur.',
    'keys' => [
      'create' => 'Permet à un utilisateur de créer une nouvelle base de données pour ce serveur.',
      'read' => 'Permet à un utilisateur de visualiser la base de données associée à ce serveur.',
      'update' => 'Permet à un utilisateur de faire pivoter le mot de passe d\'une instance de base de données. Si l\'utilisateur n\'a pas la permission de Voir le mot de passe, il ne verra pas le mot de passe mis à jour.',
      'delete' => 'Permet à un utilisateur de supprimer une instance de base de données de ce serveur.',
      'view_password' => 'Permet à un utilisateur de visualiser le mot de passe associé à une instance de base de données pour ce serveur.',
    ],
  ],

  'schedule' => [
    'description' => 'Permissions qui contrôlent l\'accès d\'un utilisateur à la gestion de la planification pour ce serveur.',
    'keys' => [
      'create' => 'Permet à un utilisateur de créer de nouvelles planifications pour ce serveur.', // task.create-schedule
      'read' => 'Permet à un utilisateur de visualiser les planifications et les tâches associées pour ce serveur.', // task.view-schedule, task.list-schedules
      'update' => 'Permet à un utilisateur de mettre à jour les planifications et les tâches de planification pour ce serveur.', // task.edit-schedule, task.queue-schedule, task.toggle-schedule
      'delete' => 'Permet à un utilisateur de supprimer les planifications pour ce serveur.', // task.delete-schedule
    ],
  ],

  'settings' => [
    'description' => 'Permissions qui contrôlent l\'accès d\'un utilisateur aux paramètres de ce serveur.',
    'keys' => [
      'rename' => 'Permet à un utilisateur de renommer ce serveur et de modifier sa description.',
      'reinstall' => 'Permet à un utilisateur de déclencher une réinstallation de ce serveur.',
    ],
  ],

  'activity' => [
    'description' => 'Permissions qui contrôlent l\'accès d\'un utilisateur aux journaux d\'activité du serveur.',
    'keys' => [
      'read' => 'Permet à un utilisateur de visualiser les journaux d\'activité du serveur.',
    ],
  ],
];
