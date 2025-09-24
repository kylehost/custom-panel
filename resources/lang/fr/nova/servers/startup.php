<?php

return [
  // alternatively "Boot settings"
  'title' => 'Paramètres de démarrage',

  'error_oops' => 'Oups !',

  'information' => [
    'title' => 'Informations de démarrage',
    'description' => 'Afficher la commande de démarrage de votre serveur.',
    'descriptionWithDocker' => 'Afficher la commande de démarrage de votre serveur et modifier l\'image Docker utilisée.',

    'command' => 'Commande de démarrage',
    'image' => 'Image Docker',
    'imageFlavorText' => 'Cette fonctionnalité avancée vous permet de sélectionner une image Docker à utiliser lors de l\'exécution de cette instance de serveur.',
    'customImageSet' => "L'image Docker de ce serveur a été définie manuellement par un administrateur et ne peut pas être modifiée via cette interface.",
  ],

  'variables' => [
    'title' => 'Variables',
    'description' => 'Ces variables sont utilisées par la procédure d\'installation du serveur. Si vous souhaitez appliquer vos modifications, vous devrez peut-être réinstaller le serveur.',
  ],
];