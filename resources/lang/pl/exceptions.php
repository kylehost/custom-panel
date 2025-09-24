<?php

return [
    'daemon_connection_failed' => 'Wystąpił błąd podczas próby komunikacji z daemonem, w wyniku czego otrzymano kod odpowiedzi HTTP/:code. Wyjątek został zalogowany.',
    'node' => [
        'servers_attached' => 'Węzeł nie może mieć podłączonych serwerów, aby go usunąć.',
        'daemon_off_config_updated' => 'Konfiguracja daemona <strong>została zaktualizowana</strong>, jednak wystąpił błąd podczas automatycznej aktualizacji pliku konfiguracyjnego na Daemonie. Będziesz musiał ręcznie zaktualizować plik konfiguracyjny (config.yml), aby Daemon zastosował te zmiany.',
    ],
    'allocations' => [
        'server_using' => 'Serwer jest obecnie przypisany do tej alokacji. Alokację można usunąć tylko wtedy, gdy żaden serwer nie jest do niej przypisany.',
        'too_many_ports' => 'Dodawanie więcej niż 1000 portów w pojedynczym zakresie naraz nie jest obsługiwane.',
        'invalid_mapping' => 'Mapowanie podane dla :port było nieprawidłowe i nie mogło zostać przetworzone.',
        'cidr_out_of_range' => 'Notacja CIDR zezwala tylko na maski między /25 a /32.',
        'port_out_of_range' => 'Porty w alokacji muszą być większe niż 1024 i mniejsze lub równe 65535.',
    ],
    'nest' => [
        'delete_has_servers' => 'Nie można usunąć gniazda z aktywnymi serwerami.',
        'egg' => [
            'delete_has_servers' => 'Nie można usunąć jajka z aktywnymi serwerami.',
            'invalid_copy_id' => 'Wybrane jajko do skopiowania skryptu nie istnieje lub kopiuje samo siebie.',
            'must_be_child' => 'Dyrektywa "Kopiuj ustawienia z" dla tego jajka musi być opcją podrzędną dla wybranego gniazda.',
            'has_children' => 'To jajko jest rodzicem jednego lub więcej innych jajek. Usuń te jajka przed usunięciem tego jajka.',
        ],
        'variables' => [
            'env_not_unique' => 'Zmienna środowiskowa :name musi być unikalna dla tego jajka.',
            'reserved_name' => 'Zmienna środowiskowa :name jest chroniona i nie może być przypisana do zmiennej.',
            'bad_validation_rule' => 'Reguła walidacji ":rule" nie jest prawidłową regułą dla tej aplikacji.',
        ],
        'importer' => [
            'json_error' => 'Wystąpił błąd podczas próby przeanalizowania pliku JSON: :error.',
            'file_error' => 'Podany plik JSON był nieprawidłowy.',
            'invalid_json_provided' => 'Podany plik JSON nie jest w formacie, który można rozpoznać.',
        ],
    ],
    'subusers' => [
        'editing_self' => 'Edycja własnego konta podrzędnego nie jest dozwolona.',
        'user_is_owner' => 'Nie można dodać właściciela serwera jako podrzędnego użytkownika dla tego serwera.',
        'subuser_exists' => 'Użytkownik o podanym adresie e-mail jest już przypisany jako podrzędny użytkownik dla tego serwera.',
    ],
    'databases' => [
        'delete_has_databases' => 'Nie można usunąć serwera hosta bazy danych, który ma aktywne bazy danych.',
    ],
    'tasks' => [
        'chain_interval_too_long' => 'Maksymalny interwał czasowy dla połączonego zadania wynosi 15 minut.',
    ],
    'locations' => [
        'has_nodes' => 'Nie można usunąć lokalizacji, która ma aktywne węzły.',
    ],
    'users' => [
        'node_revocation_failed' => 'Nie udało się unieważnić kluczy na <a href=":link">Węźle #:node</a>. :error',
    ],
    'deployment' => [
        'no_viable_nodes' => 'Nie znaleziono węzłów spełniających wymagania określone dla automatycznego wdrożenia.',
        'no_viable_allocations' => 'Nie znaleziono alokacji spełniających wymagania dla automatycznego wdrożenia.',
    ],
    'api' => [
        'resource_not_found' => 'Żądany zasób nie istnieje na tym serwerze.',
    ],
];
