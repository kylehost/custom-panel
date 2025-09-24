<?php

return [
    'title' => 'Servers',
    'welcome' => 'Welcome back, {{name}}.',

    // this toggle changes an admin's servers view.
    // the pronoun/case here should be "We're showing your servers"
    // or "Your servers shown/displayed"
    'admin_server_toggle' => [
        'yours' => 'Showing your servers',
        'others' => 'Showing others\' servers',
    ],

    'no_servers' => 'It looks like you don\'t have any servers.',
    'no_servers_others' => 'There are no servers to display.',

    'sort_by' => 'Sort by...',
    'by_name_asc' => 'Name (ascending)',
    'by_name_dsc' => 'Name (descending)',
    'by_port_asc' => 'Port (ascending)',
    'by_port_dsc' => 'Port (descending)',

    'serverFolders' => [
        'empty' => 'This folder is empty.',
        'empty_drag' => 'This folder is empty. Try dragging one in!',
        'create' => 'Create folder',
        'create_title' => 'Create new folder',
        'name' => 'Folder name',
        'name_placeholder' => 'Enter folder name...',
        'name_required' => 'Folder name is required.',
        'name_min' => 'Folder name must be at least 1 character.',
        'color' => 'Folder color',
        'color_invalid' => 'Please enter a valid hex color code (e.g. #3B82F6).',
        'created_successfully' => 'Folder created successfully.',
        'create_error' => 'Failed to create folder.',
        'updated_successfully' => 'Folder updated successfully.',
        'update_error' => 'Failed to update folder.',
        'deleted_successfully' => 'Folder deleted successfully.',
        'delete_error' => 'Failed to delete folder.',
        'deleteDialog' => [
            'title' => 'Delete folder?',
            'confirm' => 'Delete',
            'flavorText' => 'Are you sure you want to delete this folder?',
        ],
    ],
];
