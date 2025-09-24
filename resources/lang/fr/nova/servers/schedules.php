<?php

return [
  'title' => 'Schedules',
  'noSchedules' => 'Aucun schedule n\'est configuré pour ce serveur.',

  'name' => 'Nom',
  'schedule' => 'Schedule', // cron schedule

  'minute' => 'Minute',
  'hour' => 'Heure',
  'dayOfMonth' => 'Jour du mois',
  'dayMonth' => 'Jour (mois)',
  'month' => 'Mois',
  'dayOfWeek' => 'Jour de la semaine',
  'dayWeek' => 'Jour (semaine)',

  'active' => 'Actif',
  'inactive' => 'Inactif',
  'processing' => 'En cours...',

  'addNewTask' => 'Ajouter une nouvelle tâche',
  'delete' => 'Supprimer le schedule',
  'runNow' => 'Exécuter le schedule maintenant',

  'lastRun' => 'Dernière exécution : {{date, datetime}}',
  'lastRunNever' => 'Dernière exécution : n/a',

  'nextRun' => 'Prochaine exécution : {{date, datetime}}',
  'nextRunNever' => 'Prochaine exécution : n/a',

  'tasks' => [
    'command' => 'Envoyer une commande',
    'power' => 'Envoyer une action d\'alimentation',
    'backup' => 'Créer une sauvegarde',
    'unknown' => 'Action inconnue',

    'backupIgnoring' => 'Fichiers et dossiers ignorés :',

    'continueOnFailure' => 'Continuer en cas d\'échec',
    'delay' => '{{task.timeOffset}}s plus tard', // seconds

    'edit' => 'Modifier la tâche planifiée',
    'delete' => 'Supprimer la tâche planifiée',

    'deleteDialog' => [
      'title' => 'Confirmer la suppression de la tâche',
      'confirm' => 'Supprimer la tâche',
      'flavorText' => 'Êtes-vous sûr de vouloir supprimer cette tâche ? Cette action ne peut pas être annulée.',
    ],
  ],

  'edit' => [
    'createBtn' => 'Créer le schedule',
    'editBtn' => 'Modifier le schedule',

    'createTitle' => 'Créer un schedule',
    'editTitle' => 'Modifier un schedule',

    'name' => 'Nom du schedule',
    'nameDesc' => 'Un identifiant lisible par l\'homme pour ce schedule.',

    'onlyWhenOnline' => 'Uniquement lorsque le serveur est en ligne',
    'onlyWhenOnlineDesc' => 'N\'exécuter ce schedule que lorsque le serveur est en état de fonctionnement.',

    'enabled' => 'Schedule activé',
    'enabledDesc' => 'Ce schedule sera exécuté automatiquement s\'il est activé.',

    'cronHelper' => 'Le système de schedule utilise la syntaxe Cron pour définir les schedules. Si vous avez besoin d\'aide pour comprendre la syntaxe, vous pouvez utiliser <1>Cron Helper</1>.',

    'save' => 'Enregistrer les modifications',
  ],

  'deleteDialog' => [
    'title' => 'Supprimer le schedule ?',
    'confirm' => 'Supprimer',
    'flavorText' => 'Toutes les tâches seront supprimées et tous les processus en cours seront terminés.',
  ],

  'taskDetails' => [
    'editTitle' => 'Modifier la tâche',
    'createTitle' => 'Créer une tâche',

    'timeOffset' => 'Décalage temporel (en secondes)',
    'timeOffsetDesc' => 'Le temps d\'attente après l\'exécution de la tâche précédente avant de lancer celle-ci. Si c\'est la première tâche du schedule, ce décalage ne sera pas appliqué.',

    'payload' => 'Charge utile',
    'power' => [
      'start' => 'Démarrer le serveur',
      'restart' => 'Redémarrer le serveur',
      'stop' => 'Arrêter le serveur',
      'kill' => 'Terminer le serveur',
    ],

    'ignored' => 'Fichiers ignorés',
    'ignoredDesc' => 'Facultatif. Inclure les fichiers et dossiers à exclure de cette sauvegarde. Par défaut, le contenu de votre fichier .pteroignore sera utilisé. Si vous avez atteint votre limite de sauvegarde, la sauvegarde la plus ancienne sera supprimée.',

    'continueOnFailure' => 'Continuer en cas d\'échec',
    'continueOnFailureDesc' => 'Les tâches futures seront exécutées en cas d\'échec de cette tâche.',

    'save' => 'Enregistrer les modifications',
    'create' => 'Créer la tâche',

    'errors' => [
      'payloadReq' => 'Une charge utile de tâche doit être fournie.',
      'timeOffsetType' => 'Le décalage temporel doit être un nombre valide entre 0 et 900.',
      'timeOffsetReq' => 'Un décalage temporel doit être fourni.',
      'timeOffsetMin' => 'Le décalage temporel doit être d\'au moins 0 seconde.',
      'timeOffsetMax' => 'Le décalage temporel doit être inférieur à 900 secondes.',

      'backup' => 'Une tâche de sauvegarde ne peut pas être créée lorsque la limite de sauvegarde du serveur est définie sur 0.',
    ],
  ],
];
