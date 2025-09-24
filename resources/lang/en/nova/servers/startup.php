<?php

return [
  // alternatively "Boot settings"
  'title' => 'Startup settings',

  'error_oops' => 'Oops!',

  'information' => [
    'title' => 'Startup information',
    'description' => "View your server's startup command.",
    'descriptionWithDocker' => "View your server's startup command and change the Docker image in use.",

    'command' => 'Startup command',
    'image' => 'Docker image',
    'imageFlavorText' => 'This is an advanced feature allowing you to select a Docker image to use when running this server instance.',
    'customImageSet' => "This server's Docker image has been manually set by an administrator and cannot be changed through this UI.",
  ],

  'variables' => [
    'title' => 'Variables',
    'description' => "These variables are used by the server's installation procedure. If you want to apply your changes, you may have to reinstall the server.",
  ],
];
