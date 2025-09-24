<?php

return [
  'title' => 'Console',

  'power' => [
    'start' => 'Démarrer',
    'restart' => 'Redémarrer',
    'stop' => 'Arrêter',
    'kill' => 'Tuer', // aka force stop

    'force_stop' => 'Arrêter Forcément le Processus',
    'force_stop_flavor_text' => 'Arrêter un serveur de force peut entraîner une corruption des données.',
    'force_stop_continue' => 'Continuer',
  ],

  'statuses' => [
    'offline' => 'Hors ligne',
    'starting' => 'En cours de démarrage',
    'running' => 'En marche',
  ],

  'cards' => [
    'address' => 'Adresse',
    'uptime' => 'Temps de fonctionnement',
    'cpu' => 'Charge CPU',
    'memory' => 'Mémoire', // RAM, not drive/disk/storage
    'disk' => 'Disque',
    'network' => 'Réseau',
    'network_inbound' => 'Entrant',
    'network_outbound' => 'Sortant',
    'server_id' => 'ID du serveur',
  ],

  'node_maintenance' => 'Le nœud sur lequel ce serveur est hébergé est actuellement en maintenance et toutes les actions sont indisponibles.',
  'installing' => 'Ce serveur est actuellement en cours d\'installation et la plupart des actions sont indisponibles.',
  'transferring' => 'Ce serveur est actuellement en cours de transfert vers un autre nœud et toutes les actions sont indisponibles.',

  'command_input' => 'Entrer une commande...',
];