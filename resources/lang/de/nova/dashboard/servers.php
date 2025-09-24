<?php

return [
    'title' => 'Server',
    'welcome' => 'Willkommen zurück, {{name}}.',

    // this toggle changes an admin's servers view.
    // the pronoun/case here should be "We're showing your servers"
    // or "Your servers shown/displayed"
    'admin_server_toggle' => [
        'yours' => 'Ihre Server anzeigen',
        'others' => 'Server anderer anzeigen',
    ],

    'no_servers' => 'Es scheint, als hätten Sie keine Server.',
    'no_servers_others' => 'Es gibt keine Server anzuzeigen.',

    'sort_by' => 'Sortieren nach...',
    'by_name_asc' => 'Name (aufsteigend)',
    'by_name_dsc' => 'Name (absteigend)',
    'by_port_asc' => 'Port (aufsteigend)',
    'by_port_dsc' => 'Port (absteigend)',

    'serverFolders' => [
        'empty' => 'Dieser Ordner ist leer.',
        'empty_drag' => 'Dieser Ordner ist leer. Versuchen Sie, einen hineinzuziehen!',
        'create' => 'Ordner erstellen',
        'create_title' => 'Neuen Ordner erstellen',
        'name' => 'Ordnername',
        'name_placeholder' => 'Ordnername eingeben...',
        'name_required' => 'Ein Ordnername ist erforderlich.',
        'name_min' => 'Der Ordnername muss mindestens 1 Zeichen lang sein.',
        'color' => 'Ordnerfarbe',
        'color_invalid' => 'Bitte geben Sie einen gültigen Hex-Farbcode ein (z. B. #3B82F6).',
        'created_successfully' => 'Ordner erfolgreich erstellt.',
        'create_error' => 'Ordner konnte nicht erstellt werden.',
        'updated_successfully' => 'Ordner erfolgreich aktualisiert.',
        'update_error' => 'Ordner konnte nicht aktualisiert werden.',
        'deleted_successfully' => 'Ordner erfolgreich gelöscht.',
        'delete_error' => 'Ordner konnte nicht gelöscht werden.',
        'deleteDialog' => [
            'title' => 'Ordner löschen?',
            'confirm' => 'Löschen',
            'flavorText' => 'Sind Sie sicher, dass Sie diesen Ordner löschen möchten?',
        ],
    ],
];