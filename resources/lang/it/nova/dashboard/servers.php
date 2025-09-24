<?php

return [
    'title' => 'Server',
    'welcome' => 'Bentornato, {{name}}.',

    // this toggle changes an admin's servers view.
    // the pronoun/case here should be "We're showing your servers"
    // or "Your servers shown/displayed"
    'admin_server_toggle' => [
        'yours' => 'Mostra i tuoi server',
        'others' => 'Mostra i server degli altri',
    ],

    'no_servers' => 'Sembra che tu non abbia server.',
    'no_servers_others' => 'Non ci sono server da visualizzare.',

    'sort_by' => 'Ordina per...',
    'by_name_asc' => 'Nome (crescente)',
    'by_name_dsc' => 'Nome (decrescente)',
    'by_port_asc' => 'Porta (crescente)',
    'by_port_dsc' => 'Porta (decrescente)',

    'serverFolders' => [
        'empty' => 'Questa cartella è vuota.',
        'empty_drag' => 'Questa cartella è vuota. Prova a trascinarne una!',
        'create' => 'Crea cartella',
        'create_title' => 'Crea nuova cartella',
        'name' => 'Nome cartella',
        'name_placeholder' => 'Inserisci il nome della cartella...',
        'name_required' => 'Il nome della cartella è obbligatorio.',
        'name_min' => 'Il nome della cartella deve essere di almeno 1 carattere.',
        'color' => 'Colore cartella',
        'color_invalid' => 'Inserisci un codice colore esadecimale valido (es. #3B82F6).',
        'created_successfully' => 'Cartella creata con successo.',
        'create_error' => 'Impossibile creare la cartella.',
        'updated_successfully' => 'Cartella aggiornata con successo.',
        'update_error' => 'Impossibile aggiornare la cartella.',
        'deleted_successfully' => 'Cartella eliminata con successo.',
        'delete_error' => 'Impossibile eliminare la cartella.',
        'deleteDialog' => [
            'title' => 'Eliminare cartella?',
            'confirm' => 'Elimina',
            'flavorText' => 'Sei sicuro di voler eliminare questa cartella?',
        ],
    ],
];