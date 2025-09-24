<?php

return [
  'title' => 'Bases de données',
  'databasesAllocated' => '{{length}} base(s) de données sur {{limit}} ont été allouées à ce serveur.',
  'noDatabases' => 'Il semble que vous n\'ayez pas de bases de données.',
  'databasesBlocked' => 'La création de bases de données n\'est pas autorisée pour ce serveur.',

  'name' => 'Nom',
  'endpoint' => 'Point de terminaison',
  'username' => 'Nom d\'utilisateur',
  'connectionsFrom' => 'Connexions depuis', // Accept connections from IP

  'newDatabaseBtn' => 'Nouvelle base de données',
  'create' => [
    'title' => 'Créer une nouvelle base de données',

    'name' => 'Nom de la base de données',
    'nameDesc' => 'Un nom descriptif pour votre instance de base de données.',

    'connectionsFromDesc' => 'D\'où les connexions devraient être autorisées. Laissez vide pour autoriser les connexions de n\'importe où.',

    'createButton' => 'Créer la base de données',
  ],

  'delete' => [
    'title' => 'Confirmer la suppression de la base de données',
    'confirm' => 'Supprimer la base de données',
    'flavorText' => 'La suppression d\'une base de données est une action permanente, elle ne peut pas être annulée. Cela supprimera définitivement la base de données <1>{{name}}</1> et supprimera toutes les données associées.',

    'confirmName' => 'Confirmer le nom de la base de données',
    'confirmNameDesc' => 'Entrez le nom de la base de données pour confirmer la suppression.',
  ],

  'connDetails' => [
    'title' => 'Détails de la connexion à la base de données',
    'jdbc' => 'Chaîne de connexion JDBC',
    'close' => 'Fermer',
    'rotatePassword' => 'Changer le mot de passe',
  ],
];