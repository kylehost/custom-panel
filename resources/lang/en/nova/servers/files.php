<?php

return [
  'title' => 'Files',

  'newFolder' => 'New folder',
  'newFile' => 'New file',

  'emptyDir' => 'This directory seems to be empty.',

  'name' => 'Name',
  'size' => 'Size',
  'lastModified' => 'Last modified at',

  'dropdown' => [
    'rename' => 'Rename',
    'move' => 'Move',
    'permissions' => 'Permissions',
    'copy' => 'Copy',
    'unarchive' => 'Unarchive',
    'archive' => 'Archive',
    'download' => 'Download',
    'delete' => 'Delete',
  ],

  'massActions' => [
    'archiving' => 'Archiving files...',
    'deleting' => 'Deleting files...',
  ],

  'fileUploadStatusTooltip' => '{{count}} files are uploading, click to view',

  'editor' => [
    'title' => 'File editor',
    'save' => 'Save file',
    'create' => 'Create file',
    'pteroignore' => "You're editing a <1>.pteroignore</1> file. Any files or directories listed in here will be excluded from backups. Wildcards are supported by using an asterisk (<3>*</3>). You can negate a prior rule by prepending an exclamation point (<5>!</5>).",
  ],

  'upload' => [
    'upload' => 'Upload',
    'dragDrop' => 'Drag and drop files to upload.',
    'folderError' => 'Folder uploads are not supported at this time.',
  ],

  'dialogs' => [
    'delete' => [
      'titleFile' => 'Delete file',
      'titleDir' => 'Delete directory',
      'flavorText' => 'You will not be able to recover the contents of <1>{{name}}</1> once deleted.',
      'confirm' => 'Delete',
    ],

    'massDelete' => [
      'title' => 'Delete files',
      // in Polish this will need plurals (flavorText_one, _few, _many)
      // _few => 2, 3, 4, other edge cases
      // _many => generally 5 or more
      'flavorText' => 'Are you sure you want to delete {{count}} files?',
      'flavorText2' => 'This is a permanent action and the files cannot be recovered.',
      // this needs plurals too
      'andOthers' => 'and {{count}} others...',
    ],

    'chmod' => [
      'title' => 'Update permissions',
      'mode' => 'File mode',
      'update' => 'Update',
    ],

    'fileUploadList' => [
      'title' => 'File Uploads',
      'description' => 'The following files are being uploaded to your server.',
      'cancel' => 'Cancel uploads',
      'close' => 'Close',
    ],

    'create' => [
      'title' => 'Create a file',
      'name' => 'File name',
      'desc' => 'Enter the name that this file should be saved as.',
      'create' => 'Create file',
    ],

    'rename' => [
      'title' => 'Rename file or folder',
      'moveTitle' => 'Move file or folder',
      'name' => 'File name',
      'moveDesc' => 'Enter the new name and directory of this file or folder, relative to the current directory.',
      'newLocation' => '<0>New location:</0> {{location}}',
      'move' => 'Move',
      'rename' => 'Rename',
    ],

    'createDir' => [
      'title' => 'Create directory',
      'createdAs' => '<0>This directory will be created as</0> <1>/home/container/<2>{{directory}}</2></1>',
      'create' => 'Create',
    ],
  ],
];
