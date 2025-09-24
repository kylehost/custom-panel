<?php

return [
    'daemon_connection_failed' => 'Si è verificata un\'eccezione durante il tentativo di comunicazione con il daemon, con conseguente codice di risposta HTTP/:code. Questa eccezione è stata registrata.',
    'node' => [
        'servers_attached' => 'Un nodo deve non avere server collegati per poter essere eliminato.',
        'daemon_off_config_updated' => 'La configurazione del daemon <strong>è stata aggiornata</strong>, tuttavia si è verificato un errore durante il tentativo di aggiornare automaticamente il file di configurazione sul Daemon. Dovrai aggiornare manualmente il file di configurazione (config.yml) per applicare queste modifiche.',
    ],
    'allocations' => [
        'server_using' => 'Un server è attualmente assegnato a questa allocazione. Un\'allocazione può essere eliminata solo se nessun server è attualmente assegnato.',
        'too_many_ports' => 'L\'aggiunta di più di 1000 porte in un singolo intervallo contemporaneamente non è supportata.',
        'invalid_mapping' => 'La mappatura fornita per :port non è valida e non può essere elaborata.',
        'cidr_out_of_range' => 'La notazione CIDR consente solo maschere tra /25 e /32.',
        'port_out_of_range' => 'Le porte in un\'allocazione devono essere maggiori di 1024 e minori o uguali a 65535.',
    ],
    'nest' => [
        'delete_has_servers' => 'Un Nest con server attivi collegati non può essere eliminato dal Pannello.',
        'egg' => [
            'delete_has_servers' => 'Un Egg con server attivi collegati non può essere eliminato dal Pannello.',
            'invalid_copy_id' => 'L\'Egg selezionato per copiare uno script da non esiste oppure sta copiando uno script esso stesso.',
            'must_be_child' => 'La direttiva "Copia impostazioni da" per questo Egg deve essere un\'opzione figlia per il Nest selezionato.',
            'has_children' => 'Questo Egg è il padre di uno o più altri Egg. Elimina prima quegli Egg prima di eliminare questo Egg.',
        ],
        'variables' => [
            'env_not_unique' => 'La variabile d\'ambiente :name deve essere univoca per questo Egg.',
            'reserved_name' => 'La variabile d\'ambiente :name è protetta e non può essere assegnata a una variabile.',
            'bad_validation_rule' => 'La regola di convalida ":rule" non è una regola valida per questa applicazione.',
        ],
        'importer' => [
            'json_error' => 'Si è verificato un errore durante il tentativo di analizzare il file JSON: :error.',
            'file_error' => 'Il file JSON fornito non è valido.',
            'invalid_json_provided' => 'Il file JSON fornito non è in un formato riconoscibile.',
        ],
    ],
    'subusers' => [
        'editing_self' => 'Modificare il proprio account subutente non è consentito.',
        'user_is_owner' => 'Non puoi aggiungere il proprietario del server come subutente per questo server.',
        'subuser_exists' => 'Un utente con quell\'indirizzo email è già assegnato come subutente per questo server.',
    ],
    'databases' => [
        'delete_has_databases' => 'Impossibile eliminare un server host di database che ha database attivi collegati.',
    ],
    'tasks' => [
        'chain_interval_too_long' => 'L\'intervallo massimo di tempo per un\'attività concatenata è di 15 minuti.',
    ],
    'locations' => [
        'has_nodes' => 'Impossibile eliminare una posizione che ha nodi attivi collegati.',
    ],
    'users' => [
        'node_revocation_failed' => 'Impossibile revocare le chiavi su <a href=":link">Nodo #:node</a>. :error',
    ],
    'deployment' => [
        'no_viable_nodes' => 'Non sono stati trovati nodi che soddisfino i requisiti specificati per la distribuzione automatica.',
        'no_viable_allocations' => 'Non sono state trovate allocazioni che soddisfino i requisiti per la distribuzione automatica.',
    ],
    'api' => [
        'resource_not_found' => 'La risorsa richiesta non esiste su questo server.',
    ],
];