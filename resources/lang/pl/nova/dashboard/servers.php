<?php

return [
    'title' => 'Serwery',
    'welcome' => 'Witaj ponownie, {{name}}.',

    // this toggle changes an admin's servers view.
    // the pronoun/case here should be "We're showing your servers"
    // or "Your servers shown/displayed"
    'admin_server_toggle' => [
        'yours' => 'Wyświetlamy Twoje serwery',
        'others' => 'Wyświetlamy serwery innych użytkowników',
    ],

    'no_servers' => 'Wygląda na to, że nie masz żadnych serwerów.',
    'no_servers_others' => 'Nie ma serwerów do wyświetlenia.',

    'sort_by' => 'Sortuj według...',
    'by_name_asc' => 'Nazwa (rosnąco)',
    'by_name_dsc' => 'Nazwa (malejąco)',
    'by_port_asc' => 'Port (rosnąco)',
    'by_port_dsc' => 'Port (malejąco)',

    'serverFolders' => [
        'empty' => 'Ten folder jest pusty.',
        'empty_drag' => 'Ten folder jest pusty. Spróbuj przeciągnąć plik!',
        'create' => 'Utwórz folder',
        'create_title' => 'Utwórz nowy folder',
        'name' => 'Nazwa folderu',
        'name_placeholder' => 'Wprowadź nazwę folderu...',
        'name_required' => 'Nazwa folderu jest wymagana.',
        'name_min' => 'Nazwa folderu musi mieć co najmniej 1 znak.',
        'color' => 'Kolor folderu',
        'color_invalid' => 'Wprowadź poprawny kod koloru heksadecymalnego (np. #3B82F6).',
        'created_successfully' => 'Folder został utworzony pomyślnie.',
        'create_error' => 'Nie udało się utworzyć folderu.',
        'updated_successfully' => 'Folder został zaktualizowany pomyślnie.',
        'update_error' => 'Nie udało się zaktualizować folderu.',
        'deleted_successfully' => 'Folder został usunięty pomyślnie.',
        'delete_error' => 'Nie udało się usunąć folderu.',
        'deleteDialog' => [
            'title' => 'Usunąć folder?',
            'confirm' => 'Usuń',
            'flavorText' => 'Czy na pewno chcesz usunąć ten folder?',
        ],
    ],
];
