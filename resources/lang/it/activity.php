<?php

/**
 * Contains all of the translation strings for different activity log
 * events. These should be keyed by the value in front of the colon (:)
 * in the event name. If there is no colon present, they should live at
 * the top level.
 */
return [
    'auth' => [
        'fail' => 'Tentativo di accesso fallito',
        'success' => 'Accesso effettuato',
        'password-reset' => 'Ripristino password',
        'reset-password' => 'Richiesta di ripristino password',
        'checkpoint' => 'Richiesta autenticazione a due fattori',
        'recovery-token' => 'Utilizzato token di ripristino a due fattori',
        'token' => 'Risolta sfida autenticazione a due fattori',
        'ip-blocked' => 'Richiesta bloccata da un indirizzo IP non elencato per :identifier',
        'sftp' => [
            'fail' => 'Tentativo di accesso SFTP fallito',
        ],
    ],
    'user' => [
        'account' => [
            'email-changed' => 'Email cambiata da :old a :new',
            'password-changed' => 'Password cambiata',
        ],
        'api-key' => [
            'create' => 'Nuova chiave API creata :identifier',
            'delete' => 'Chiave API eliminata :identifier',
        ],
        'ssh-key' => [
            'create' => 'Chiave SSH aggiunta :fingerprint all\'account',
            'delete' => 'Chiave SSH rimossa :fingerprint dall\'account',
        ],
        'two-factor' => [
            'create' => 'Autenticazione a due fattori abilitata',
            'delete' => 'Autenticazione a due fattori disabilitata',
        ],
    ],
    'server' => [
        'reinstall' => 'Server reinstallato',
        'console' => [
            'command' => 'Eseguito ":command" sul server',
        ],
        'power' => [
            'start' => 'Server avviato',
            'stop' => 'Server arrestato',
            'restart' => 'Server riavviato',
            'kill' => 'Processo del server terminato',
        ],
        'backup' => [
            'download' => 'Backup :name scaricato',
            'delete' => 'Backup :name eliminato',
            'restore' => 'Backup :name ripristinato (file eliminati: :truncate)',
            'restore-complete' => 'Completato il ripristino del backup :name',
            'restore-failed' => 'Ripristino del backup :name fallito',
            'start' => 'Nuovo backup :name avviato',
            'complete' => 'Backup :name contrassegnato come completato',
            'fail' => 'Backup :name contrassegnato come fallito',
            'lock' => 'Backup :name bloccato',
            'unlock' => 'Backup :name sbloccato',
        ],
        'database' => [
            'create' => 'Nuovo database :name creato',
            'rotate-password' => 'Password ruotata per il database :name',
            'delete' => 'Database :name eliminato',
        ],
        'file' => [
            'compress_one' => 'Compresso :directory:file',
            'compress_other' => 'Compressi :count file in :directory',
            'read' => 'Visualizzato il contenuto di :file',
            'copy' => 'Creata una copia di :file',
            'create-directory' => 'Creata directory :directory:name',
            'decompress' => 'Decompresso :files in :directory',
            'delete_one' => 'Eliminato :directory:files.0',
            'delete_other' => 'Eliminati :count file in :directory',
            'download' => 'Scaricato :file',
            'pull' => 'Scaricato un file remoto da :url in :directory',
            'rename_one' => 'Rinominato :directory:files.0.from in :directory:files.0.to',
            'rename_other' => 'Rinominati :count file in :directory',
            'write' => 'Scritto nuovo contenuto in :file',
            'upload' => 'Inizio caricamento file',
            'uploaded' => 'Caricato :directory:file',
        ],
        'sftp' => [
            'denied' => 'Accesso SFTP bloccato a causa delle autorizzazioni',
            'create_one' => 'Creato :files.0',
            'create_other' => 'Creati :count nuovi file',
            'write_one' => 'Modificato il contenuto di :files.0',
            'write_other' => 'Modificati i contenuti di :count file',
            'delete_one' => 'Eliminato :files.0',
            'delete_other' => 'Eliminati :count file',
            'create-directory_one' => 'Creata la directory :files.0',
            'create-directory_other' => 'Create :count directories',
            'rename_one' => 'Rinominato :files.0.from in :files.0.to',
            'rename_other' => 'Rinominati o spostati :count file',
        ],
        'allocation' => [
            'create' => 'Aggiunto :allocation al server',
            'notes' => 'Aggiornate le note per :allocation da ":old" a ":new"',
            'primary' => 'Impostato :allocation come allocazione primaria del server',
            'delete' => 'Eliminata l\'allocazione :allocation',
        ],
        'schedule' => [
            'create' => 'Creata la pianificazione :name',
            'update' => 'Aggiornata la pianificazione :name',
            'execute' => 'Esecuzione manuale della pianificazione :name',
            'delete' => 'Eliminata la pianificazione :name',
        ],
        'task' => [
            'create' => 'Creata una nuova attività ":action" per la pianificazione :name',
            'update' => 'Aggiornata l\'attività ":action" per la pianificazione :name',
            'delete' => 'Eliminata un\'attività per la pianificazione :name',
        ],
        'settings' => [
            'rename' => 'Rinominato il server da :old a :new',
            'description' => 'Modificata la descrizione del server da :old a :new',
        ],
        'startup' => [
            'edit' => 'Modificata la variabile :variable da ":old" a ":new"',
            'image' => 'Aggiornata l\'immagine Docker per il server da :old a :new',
        ],
        'subuser' => [
            'create' => 'Aggiunto :email come sottoutente',
            'update' => 'Aggiornate le autorizzazioni del sottoutente per :email',
            'delete' => 'Rimosso :email come sottoutente',
        ],
    ],
];
