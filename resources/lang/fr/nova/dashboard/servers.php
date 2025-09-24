<?php

return [
    'title' => 'Serveurs',
    'welcome' => 'Bienvenue, {{name}}.',

    // this toggle changes an admin's servers view.
    // the pronoun/case here should be "We're showing your servers"
    // or "Your servers shown/displayed"
    'admin_server_toggle' => [
        'yours' => 'Affichage de vos serveurs',
        'others' => 'Affichage des serveurs des autres',
    ],

    'no_servers' => 'Il semble que vous n\'ayez aucun serveur.',
    'no_servers_others' => 'Il n\'y a aucun serveur à afficher.',

    'sort_by' => 'Trier par...',
    'by_name_asc' => 'Nom (ascendant)',
    'by_name_dsc' => 'Nom (descendant)',
    'by_port_asc' => 'Port (ascendant)',
    'by_port_dsc' => 'Port (descendant)',

    'serverFolders' => [
        'empty' => 'Ce dossier est vide.',
        'empty_drag' => 'Ce dossier est vide. Essayez de glisser un élément à l\'intérieur !',
        'create' => 'Créer un dossier',
        'create_title' => 'Créer un nouveau dossier',
        'name' => 'Nom du dossier',
        'name_placeholder' => 'Entrez le nom du dossier...',
        'name_required' => 'Le nom du dossier est requis.',
        'name_min' => 'Le nom du dossier doit contenir au moins 1 caractère.',
        'color' => 'Couleur du dossier',
        'color_invalid' => 'Veuillez entrer un code couleur hexadécimal valide (par exemple, #3B82F6).',
        'created_successfully' => 'Dossier créé avec succès.',
        'create_error' => 'Échec de la création du dossier.',
        'updated_successfully' => 'Dossier mis à jour avec succès.',
        'update_error' => 'Échec de la mise à jour du dossier.',
        'deleted_successfully' => 'Dossier supprimé avec succès.',
        'delete_error' => 'Échec de la suppression du dossier.',
        'deleteDialog' => [
            'title' => 'Supprimer ce dossier ?',
            'confirm' => 'Supprimer',
            'flavorText' => 'Êtes-vous sûr de vouloir supprimer ce dossier ?',
        ],
    ],
];