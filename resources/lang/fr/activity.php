<?php

/**
 * Contains all of the translation strings for different activity log
 * events. These should be keyed by the value in front of the colon (:)
 * in the event name. If there is no colon present, they should live at
 * the top level.
 */
return [
    'auth' => [
        'fail' => 'Échec de la connexion',
        'success' => 'Connexion réussie',
        'password-reset' => 'Réinitialisation du mot de passe',
        'reset-password' => 'Demande de réinitialisation du mot de passe',
        'checkpoint' => 'Demande d\'authentification à deux facteurs',
        'recovery-token' => 'Utilisation d\'un jeton de récupération à deux facteurs',
        'token' => 'Défis à deux facteurs résolu',
        'ip-blocked' => 'Requête bloquée depuis une adresse IP non répertoriée pour :identifier',
        'sftp' => [
            'fail' => 'Échec de la connexion SFTP',
        ],
    ],
    'user' => [
        'account' => [
            'email-changed' => 'Adresse e-mail modifiée de :old à :new',
            'password-changed' => 'Mot de passe modifié',
        ],
        'api-key' => [
            'create' => 'Nouvelle clé API créée :identifier',
            'delete' => 'Clé API supprimée :identifier',
        ],
        'ssh-key' => [
            'create' => 'Clé SSH ajoutée :fingerprint au compte',
            'delete' => 'Clé SSH supprimée :fingerprint du compte',
        ],
        'two-factor' => [
            'create' => 'Authentification à deux facteurs activée',
            'delete' => 'Authentification à deux facteurs désactivée',
        ],
    ],
    'server' => [
        'reinstall' => 'Réinstallation du serveur',
        'console' => [
            'command' => 'Commande ":command" exécutée sur le serveur',
        ],
        'power' => [
            'start' => 'Démarrage du serveur',
            'stop' => 'Arrêt du serveur',
            'restart' => 'Redémarrage du serveur',
            'kill' => 'Processus du serveur terminé',
        ],
        'backup' => [
            'download' => 'Sauvegarde :name téléchargée',
            'delete' => 'Sauvegarde :name supprimée',
            'restore' => 'Restauration de la sauvegarde :name (fichiers supprimés :truncate)',
            'restore-complete' => 'Restauration de la sauvegarde :name terminée',
            'restore-failed' => 'Restauration de la sauvegarde :name échouée',
            'start' => 'Nouvelle sauvegarde :name démarrée',
            'complete' => 'Sauvegarde :name marquée comme terminée',
            'fail' => 'Sauvegarde :name marquée comme échouée',
            'lock' => 'Sauvegarde :name verrouillée',
            'unlock' => 'Sauvegarde :name déverrouillée',
        ],
        'database' => [
            'create' => 'Nouvelle base de données créée :name',
            'rotate-password' => 'Mot de passe de la base de données :name modifié',
            'delete' => 'Base de données :name supprimée',
        ],
        'file' => [
            'compress_one' => 'Fichier :directory:file compressé',
            'compress_other' => ':count fichiers compressés dans :directory',
            'read' => 'Contenu du fichier :file consulté',
            'copy' => 'Copie du fichier :file créée',
            'create-directory' => 'Répertoire :directory:name créé',
            'decompress' => ':files fichiers décompressés dans :directory',
            'delete_one' => 'Fichier :directory:files.0 supprimé',
            'delete_other' => ':count fichiers supprimés dans :directory',
            'download' => 'Fichier :file téléchargé',
            'pull' => 'Fichier distant téléchargé depuis :url vers :directory',
            'rename_one' => 'Fichier :directory:files.0.from renommé en :directory:files.0.to',
            'rename_other' => ':count fichiers renommés dans :directory',
            'write' => 'Nouveau contenu écrit dans :file',
            'upload' => 'Téléchargement de fichier commencé',
            'uploaded' => 'Fichier :directory:file téléchargé',
        ],
        'sftp' => [
            'denied' => 'Accès SFTP bloqué en raison des permissions',
            'create_one' => 'Fichier :files.0 créé',
            'create_other' => ':count nouveaux fichiers créés',
            'write_one' => 'Contenu du fichier :files.0 modifié',
            'write_other' => 'Contenu de :count fichiers modifié',
            'delete_one' => 'Fichier :files.0 supprimé',
            'delete_other' => ':count fichiers supprimés',
            'create-directory_one' => 'Répertoire :files.0 créé',
            'create-directory_other' => ':count répertoires créés',
            'rename_one' => 'Fichier :files.0.from renommé en :files.0.to',
            'rename_other' => ':count fichiers renommés ou déplacés',
        ],
        'allocation' => [
            'create' => 'Allocation :allocation ajoutée au serveur',
            'notes' => 'Notes de l\'allocation :allocation mises à jour de ":old" à ":new"',
            'primary' => 'Allocation :allocation définie comme allocation principale du serveur',
            'delete' => 'Allocation :allocation supprimée',
        ],
        'schedule' => [
            'create' => 'Planification :name créée',
            'update' => 'Planification :name mise à jour',
            'execute' => 'Planification :name exécutée manuellement',
            'delete' => 'Planification :name supprimée',
        ],
        'task' => [
            'create' => 'Nouvelle tâche ":action" créée pour la planification :name',
            'update' => 'Tâche ":action" mise à jour pour la planification :name',
            'delete' => 'Tâche supprimée pour la planification :name',
        ],
        'settings' => [
            'rename' => 'Serveur renommé de :old à :new',
            'description' => 'Description du serveur modifiée de :old à :new',
        ],
        'startup' => [
            'edit' => 'Variable :variable modifiée de ":old" à ":new"',
            'image' => 'Image Docker du serveur modifiée de :old à :new',
        ],
        'subuser' => [
            'create' => 'Sous-utilisateur :email ajouté',
            'update' => 'Permissions du sous-utilisateur :email mises à jour',
            'delete' => 'Sous-utilisateur :email supprimé',
        ],
    ],
];
