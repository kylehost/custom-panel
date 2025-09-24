<?php

return [
  'title' => 'Fichiers',

  'newFolder' => 'Nouveau dossier',
  'newFile' => 'Nouveau fichier',

  'emptyDir' => 'Ce répertoire semble être vide.',

  'name' => 'Nom',
  'size' => 'Taille',
  'lastModified' => 'Dernière modification le',

  'dropdown' => [
    'rename' => 'Renommer',
    'move' => 'Déplacer',
    'permissions' => 'Permissions',
    'copy' => 'Copier',
    'unarchive' => 'Décompresser',
    'archive' => 'Compresser',
    'download' => 'Télécharger',
    'delete' => 'Supprimer',
  ],

  'massActions' => [
    'archiving' => 'Archivage des fichiers...',
    'deleting' => 'Suppression des fichiers...',
  ],

  'fileUploadStatusTooltip' => '{{count}} fichiers sont en cours de chargement, cliquez pour voir',

  'editor' => [
    'title' => 'Éditeur de fichiers',
    'save' => 'Enregistrer le fichier',
    'create' => 'Créer un fichier',
    'pteroignore' => 'Vous éditez un fichier <1>.pteroignore</1>. Tous les fichiers ou répertoires listés ici seront exclus des sauvegardes. Les caractères génériques sont pris en charge en utilisant un astérisque (<3>*</3>). Vous pouvez nier une règle antérieure en préfixant un point d\'exclamation (<5>!</5>).',
  ],

  'upload' => [
    'upload' => 'Téléverser',
    'dragDrop' => 'Glissez et déposez des fichiers pour les téléverser.',
    'folderError' => 'Le téléversement de dossiers n\'est pas pris en charge pour le moment.',
  ],

  'dialogs' => [
    'delete' => [
      'titleFile' => 'Supprimer le fichier',
      'titleDir' => 'Supprimer le répertoire',
      'flavorText' => 'Vous ne pourrez pas récupérer le contenu de <1>{{name}}</1> une fois supprimé.',
      'confirm' => 'Supprimer',
    ],

    'massDelete' => [
      'title' => 'Supprimer des fichiers',
      'flavorText_one' => 'Êtes-vous sûr de vouloir supprimer ce fichier ?',
      'flavorText_few' => 'Êtes-vous sûr de vouloir supprimer {{count}} fichiers ?',
      'flavorText_many' => 'Êtes-vous sûr de vouloir supprimer {{count}} fichiers ?',
      'flavorText2' => 'Cette action est permanente et les fichiers ne pourront pas être récupérés.',
      'andOthers_one' => 'et 1 autre...',
      'andOthers_few' => 'et {{count}} autres...',
      'andOthers_many' => 'et {{count}} autres...',
    ],

    'chmod' => [
      'title' => 'Mettre à jour les permissions',
      'mode' => 'Mode de fichier',
      'update' => 'Mettre à jour',
    ],

    'fileUploadList' => [
      'title' => 'Téléversements de fichiers',
      'description' => 'Les fichiers suivants sont en cours de téléversement sur votre serveur.',
      'cancel' => 'Annuler les téléversements',
      'close' => 'Fermer',
    ],

    'create' => [
      'title' => 'Créer un fichier',
      'name' => 'Nom du fichier',
      'desc' => 'Entrez le nom sous lequel ce fichier doit être enregistré.',
      'create' => 'Créer le fichier',
    ],

    'rename' => [
      'title' => 'Renommer un fichier ou un dossier',
      'moveTitle' => 'Déplacer un fichier ou un dossier',
      'name' => 'Nom du fichier',
      'moveDesc' => 'Entrez le nouveau nom et le nouveau répertoire de ce fichier ou de ce dossier, par rapport au répertoire actuel.',
      'newLocation' => '<0>Nouveau emplacement:</0> {{location}}',
      'move' => 'Déplacer',
      'rename' => 'Renommer',
    ],

    'createDir' => [
      'title' => 'Créer un répertoire',
      'createdAs' => '<0>Ce répertoire sera créé comme</0> <1>/home/container/<2>{{directory}}</2></1>',
      'create' => 'Créer',
    ],
  ],
];