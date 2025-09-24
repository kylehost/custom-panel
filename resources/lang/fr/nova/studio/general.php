<?php

return [
  'title' => 'Paramètres généraux',
  'subtitle' => 'Configurez Nova selon vos préférences.',

  'customFooter' => 'Pied de page personnalisé',
  'customFooterFlavorText' => 'Contrôle si le pied de page doit contenir un pied de page personnalisé.',

  'iconImage' => 'Image d\'icône',
  'iconImageFlavorText' => 'Ceci doit être un fichier PNG. Il sera également utilisé comme icône affichée par le navigateur.',

  'updates' => [
    'title' => 'Mises à jour',
    'isUpToDate' => 'Vous utilisez Nova {{current}}. Votre panneau est à jour !',
    'needsUpdate' => 'Vous utilisez Nova {{current}}. Une mise à jour est disponible !',
    'changelog' => 'Quoi de neuf dans Nova {{latest}} ?',

    'expand' => 'Développer',
    'collapse' => 'Réduire',

    'download' => 'Téléchargez la dernière mise à jour depuis les plateformes suivantes :',
  ],

  'factoryReset' => [
    'title' => 'Réinitialiser Nova aux valeurs par défaut',
    'flavorText' => 'En réinitialisant Nova aux valeurs par défaut, vous supprimerez toutes les personnalisations apportées au thème et le restaurerez à son état d\'installation initiale. <1>Vous n\'avez généralement pas besoin de le faire.</1>',
    'button' => 'Réinitialiser aux valeurs par défaut',

    'dangerFlavorText' => 'Êtes-vous sûr de vouloir réinitialiser Nova aux valeurs par défaut ? <1>Vous perdrez toutes vos modifications.</1>',
    'reset' => 'Réinitialiser',
  ],

  'backup' => 'Sauvegarder vos modifications',
  'backupFlavorText' => 'Vous pouvez exporter vos paramètres actuels vers un fichier de sauvegarde ou importer un fichier précédemment enregistré. La sauvegarde comprend toutes les modifications apportées dans Nova Studio.',
  // buttons for the backup section
  'import' => 'Importer la sauvegarde', // alternatively Load backup
  'export' => 'Exporter la sauvegarde', // alternatively Download/Save backup
];